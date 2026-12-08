// BẢN DỊCH TIẾNG ANH của blog. Máy sinh từ /tmp/blog-en/*.json bằng `node scripts/build-blog-en.mjs`.
// Sửa bản dịch: sửa file JSON rồi chạy lại script; đừng sửa tay file này.
// Ngày, tác giả, danh mục, nguồn, nút CTA dùng chung với bản Việt trong blogPosts.ts.
import type { BlogFaq, BlogSection } from "./blogPosts";

export interface BlogPostEn {
  title: string;
  description: string;
  sections: BlogSection[];
  faq?: BlogFaq[];
}

export const BLOG_POSTS_EN: Record<string, BlogPostEn> = {
  "cac-loai-hoc-bong-han-quoc": {
    "title": "Korean Scholarships: Government, Corporate and University",
    "description": "Korean study abroad scholarships fall into three groups: the GKS government scholarship, foundation awards such as POSCO TJ Park, and university scholarships.",
    "sections": [
      {
        "paragraphs": [
          "Korean study abroad scholarships come in **three main groups**: the **GKS government scholarship** (full funding, the most competitive), **foundation scholarships** such as POSCO TJ Park or Samsung, and **scholarships from the universities themselves**, which usually discount tuition based on grades and **TOPIK level**. Full scholarships such as GKS generally **cannot be held at the same time** as another scholarship."
        ]
      },
      {
        "heading": "Quick comparison of Korean scholarship types",
        "paragraphs": [],
        "table": {
          "head": [
            "Type",
            "Example",
            "Level",
            "Usually opens"
          ],
          "rows": [
            [
              "**Government**",
              "GKS Undergraduate (GKS-U)",
              "Bachelor, associate",
              "September"
            ],
            [
              "**Government**",
              "GKS Graduate (GKS-G)",
              "Master's, PhD",
              "February"
            ],
            [
              "**Corporate foundation**",
              "POSCO Asia Fellowship",
              "Master's, PhD",
              "By university nomination"
            ],
            [
              "**University**",
              "Admission scholarship, TOPIK scholarship",
              "All levels",
              "Per admission round"
            ]
          ]
        }
      },
      {
        "heading": "What is the Korean government scholarship (GKS)?",
        "paragraphs": [
          "**GKS (Global Korea Scholarship)**, formerly KGSP, is run by **NIIED**. It covers airfare, **one year of Korean language study**, tuition and a living allowance. There are two levels: **GKS-U** for undergraduate study (under 25) and **GKS-G** for graduate study (under 40), applied for through the **embassy** or **directly to a university**."
        ]
      },
      {
        "heading": "Corporate foundation scholarships",
        "paragraphs": [
          "NIIED's Study in Korea page lists foundations such as the **POSCO TJ Park Foundation** and the **Samsung Dream Scholarship Foundation**. Foundation scholarships are usually for **graduate study** and require **nomination by a university**, so the first step is an admission offer from a partner university."
        ]
      },
      {
        "heading": "University scholarships",
        "paragraphs": [
          "This is the **most accessible** type: many universities discount first-semester tuition for international students, then assess later semesters on grades and **TOPIK level**. The discount and conditions differ by university, so read the international admission notice of the school you choose carefully."
        ]
      },
      {
        "heading": "What should you prepare before applying for Korean scholarships?",
        "paragraphs": [],
        "items": [
          "**Grades**: GKS requires an average of **80% or above** or **top 20%** of your class.",
          "**TOPIK**: not required to apply for GKS but it makes an application stand out; university scholarships are usually assessed by TOPIK level.",
          "**Essays**: the Personal Statement and Study Plan are the most decisive part for both GKS and foundation scholarships.",
          "**Timing**: GKS-U opens in September, GKS-G opens in February; start preparing **about 6 months** ahead."
        ]
      }
    ],
    "faq": [
      {
        "q": "Which Korean scholarship is fully funded?",
        "a": "**GKS** (the Korean government scholarship) is the most common full scholarship; some foundation awards such as POSCO also cover tuition and living costs."
      },
      {
        "q": "Can you hold GKS and another scholarship at the same time?",
        "a": "Usually **no**. Full scholarships such as GKS do not allow receiving another scholarship from a different source at the same time."
      },
      {
        "q": "Can you get a Korean scholarship without TOPIK?",
        "a": "Yes for GKS (TOPIK is not required to apply), but having TOPIK is an advantage; university scholarships are usually assessed by TOPIK level."
      }
    ]
  },
  "hoc-bong-gks-la-gi": {
    "title": "What Is the GKS Scholarship? Korea's Fully Funded Grant",
    "description": "GKS (Global Korea Scholarship) is Korea's fully funded government award run by NIIED: airfare, a year of Korean, tuition and a stipend, via GKS-U or GKS-G.",
    "sections": [
      {
        "paragraphs": [
          "**GKS (Global Korea Scholarship)** is the **fully funded scholarship of the Korean government** for international students, administered by the **National Institute for International Education (NIIED)**; its former name was **KGSP**. It covers **airfare, one year of Korean language study, tuition and a study allowance**, after which students continue into their main program."
        ]
      },
      {
        "heading": "What levels does GKS have?",
        "paragraphs": [
          "According to NIIED's Study in Korea page:"
        ],
        "table": {
          "head": [
            "Level",
            "Who can apply",
            "Scholarship duration",
            "Quota"
          ],
          "rows": [
            [
              "**GKS-U** (undergraduate)",
              "Under 25, high school graduation exam (THPT) completed or pending",
              "1 year of language + 4-6 years of bachelor study (or 2-3 years of associate study)",
              "286 places"
            ],
            [
              "**GKS-G** (graduate)",
              "Under 40, holding a bachelor's or master's degree",
              "1 year of language + 2 years of master's or 3 years of PhD",
              "2,000 places"
            ]
          ]
        }
      },
      {
        "heading": "Which channel do you apply through?",
        "paragraphs": [],
        "items": [
          "**Embassy track**: apply online through Study in Korea, competing within each country's quota. For GKS-U, Vietnam usually has only **a few places** through this channel.",
          "**University track**: apply directly to a participating university; there are more places, and each university sets its own schedule."
        ]
      },
      {
        "heading": "General eligibility for GKS",
        "paragraphs": [],
        "items": [
          "You and **both parents must not hold Korean citizenship**.",
          "Average grade of **80% or above**, or **top 20%** of your class.",
          "Within the age limit of each level: **under 25** (GKS-U), **under 40** (GKS-G).",
          "TOPIK is **not required** to apply, but after the language year you usually need **TOPIK level 3** to enter the main program."
        ]
      },
      {
        "heading": "GKS application calendar",
        "paragraphs": [],
        "table": {
          "head": [
            "Level",
            "Announcement",
            "Application",
            "Final results"
          ],
          "rows": [
            [
              "GKS-U",
              "September",
              "September - November",
              "December"
            ],
            [
              "GKS-G",
              "February",
              "February - March",
              "June"
            ]
          ]
        }
      }
    ],
    "faq": [
      {
        "q": "Are GKS and KGSP the same thing?",
        "a": "Yes. **KGSP** is the old name; the program was renamed **GKS (Global Korea Scholarship)**."
      },
      {
        "q": "What does the GKS scholarship cover?",
        "a": "According to NIIED: **airfare, Korean language course fees, tuition and a study allowance**. Exact amounts are in each year's guideline."
      },
      {
        "q": "When does the GKS scholarship open?",
        "a": "**GKS-U** (undergraduate) opens in September and **GKS-G** (graduate) opens in February each year."
      }
    ]
  },
  "hoc-bong-gks-dai-hoc-gks-u": {
    "title": "GKS-U 2027: Eligibility, Quotas and Application Timeline",
    "description": "GKS-U 2027 offers 286 places: 156 via embassies, 130 via universities. Under 25, grades of 80% or top 20%, apply in September, results in December.",
    "sections": [
      {
        "paragraphs": [
          "**GKS-U** is the Korean government scholarship for **undergraduate and associate study**: one year of Korean language first, then the major. The **2027** round has **286 places**, applicants must be **under 25** and have an average of **80% or above** or be in the **top 20%**. The embassy track in Vietnam closed on **30/09/2026**."
        ]
      },
      {
        "heading": "How many places does GKS-U 2027 have?",
        "paragraphs": [
          "According to NIIED:"
        ],
        "table": {
          "head": [
            "Channel",
            "Place type",
            "Places"
          ],
          "rows": [
            [
              "Embassy",
              "General",
              "88"
            ],
            [
              "Embassy",
              "Overseas Korean",
              "7"
            ],
            [
              "Embassy",
              "R-GKS (regional universities)",
              "61"
            ],
            [
              "University",
              "UIC",
              "100"
            ],
            [
              "University",
              "Associate degree",
              "30"
            ],
            [
              "**Total**",
              "",
              "**286**"
            ]
          ]
        },
        "items": [
          "According to consultancy sites, in 2027 the embassy track for Vietnam offers roughly **1 General place and 1 R-GKS place**, so competition is very high; the university track has more places."
        ]
      },
      {
        "heading": "Eligibility for GKS-U",
        "paragraphs": [],
        "items": [
          "You and both parents **must not hold Korean citizenship**.",
          "**Under 25** in the year you apply.",
          "You have completed, or are about to complete, the **high school graduation exam (THPT)** (for bachelor study you may apply holding an associate degree).",
          "Average grade of **80% or above**, or **top 20%**, or the required CGPA."
        ]
      },
      {
        "heading": "GKS-U 2027 timeline",
        "paragraphs": [],
        "table": {
          "head": [
            "Milestone",
            "When"
          ],
          "rows": [
            [
              "NIIED announcement",
              "09/09/2026"
            ],
            [
              "Embassy track (Vietnam)",
              "15/09 - 30/09/2026 (closed)"
            ],
            [
              "University track",
              "September - November 2026, per university"
            ],
            [
              "Final results",
              "December 2026 (some consultancy sites list 07/01/2027)"
            ]
          ]
        }
      },
      {
        "heading": "How should you prepare now for GKS-U 2028?",
        "paragraphs": [],
        "items": [
          "Keep your **high school average at 8.0 (80%)** or above, since this is a hard requirement.",
          "Take **TOPIK** early: not required to apply but a plus, and you need **TOPIK 3** after the language year.",
          "Pick **2-3 universities** with a suitable major and read the university-track schedule carefully, since each school has its own deadline.",
          "Write the **Personal Statement** and **Study Plan** from June-July so there is time to revise."
        ]
      }
    ],
    "faq": [
      {
        "q": "How many places does GKS-U 2027 have?",
        "a": "**286 places**: 156 through the embassy track and 130 through the university track."
      },
      {
        "q": "What is the age limit for GKS undergraduate?",
        "a": "Applicants must be **under 25** in the year they apply."
      },
      {
        "q": "Do you need TOPIK to apply for GKS-U?",
        "a": "**Not required** to apply, but after the one-year language course you usually need **TOPIK level 3** to start your major."
      }
    ]
  },
  "hoc-bong-gks-sau-dai-hoc-gks-g": {
    "title": "GKS-G: Fully Funded Master's and PhD in Korea",
    "description": "GKS-G funds 2,000 master's and PhD places a year, applying from February, results in June. Under 40, grades of 80%, and which track fits you.",
    "sections": [
      {
        "paragraphs": [
          "**GKS-G** is the Korean government scholarship for **master's and doctoral study**, with **2,000 places** a year. Applicants must be **under 40** and hold a bachelor's (or master's) degree with an average of **80% or above**. The announcement comes in **February**, applications run February-March, **final results come in June**, and study starts in September."
        ]
      },
      {
        "heading": "How many places does GKS-G have?",
        "paragraphs": [
          "According to NIIED:"
        ],
        "table": {
          "head": [
            "Channel",
            "Places"
          ],
          "rows": [
            [
              "Embassy (General 776, overseas Korean 24)",
              "800"
            ],
            [
              "University",
              "717"
            ],
            [
              "Special channel",
              "483"
            ],
            [
              "**Total**",
              "**2,000**"
            ]
          ]
        }
      },
      {
        "heading": "Embassy track or university track?",
        "paragraphs": [],
        "items": [
          "**Embassy track**: apply through the Korean Embassy in Vietnam and choose up to 3 universities; the first round is assessed in Vietnam and then forwarded to NIIED.",
          "**University track**: apply directly to one university; you should **contact a professor** with a matching research interest first, especially in engineering and the sciences."
        ]
      },
      {
        "heading": "How long is the GKS-G scholarship?",
        "paragraphs": [],
        "items": [
          "**1 year of Korean language study** (may be waived if you already have a high TOPIK level).",
          "**2 years for a master's**, **3 years for a PhD**.",
          "The scholarship covers airfare, tuition, language course fees and a study allowance; exact amounts are in each year's guideline."
        ]
      },
      {
        "heading": "What matters in a GKS-G application?",
        "paragraphs": [
          "The two most decisive parts are the **Study Plan** and the **Personal Statement**: why you chose that field and university, what you will research, and what you will do after graduating. Successful applicants usually advise starting to write **about 6 months** before the deadline and asking someone experienced to read and comment."
        ]
      }
    ],
    "faq": [
      {
        "q": "When does GKS-G open?",
        "a": "The announcement is around **February**, applications run February-March, and final results come in **June**."
      },
      {
        "q": "What is the age limit for the GKS master's scholarship?",
        "a": "Applicants must be **under 40**."
      },
      {
        "q": "How many GKS-G places are there each year?",
        "a": "About **2,000 places**: 800 through the embassy track, 717 through universities and 483 on the special channel."
      }
    ]
  },
  "hoc-bong-posco-asia-fellowship": {
    "title": "POSCO Asia Fellowship: full funding for master's and PhD in Korea",
    "description": "POSCO Asia Fellowship, run by the POSCO TJ Park Foundation, funds master's and doctoral study in Korea with full tuition and 1,000,000 won a month.",
    "sections": [
      {
        "paragraphs": [
          "**POSCO Asia Fellowship** is a scholarship from the **POSCO TJ Park Foundation** for Asian students pursuing a **master's or doctoral degree** in Korea, in any field except MBA. According to the foundation's page, the scholarship covers **full tuition**, **1,000,000 won per month** in living costs, a **1,000,000 won** settling-in allowance and health insurance. Applicants must be **accepted and nominated by a partner university**."
        ]
      },
      {
        "heading": "POSCO scholarship benefits",
        "paragraphs": [],
        "table": {
          "head": [
            "Degree level",
            "Tuition",
            "Living allowance"
          ],
          "rows": [
            [
              "Master's",
              "Full, 4 semesters",
              "1,000,000 won/month, 22 months"
            ],
            [
              "Doctoral (or combined)",
              "Full, 6 semesters",
              "1,000,000 won/month, 36 months"
            ]
          ]
        },
        "items": [
          "Plus a one-off **1,000,000 won** settling-in allowance and national health insurance."
        ]
      },
      {
        "heading": "POSCO scholarship selection process",
        "paragraphs": [
          "According to the foundation's program page:"
        ],
        "items": [
          "**November**: accepted for admission by the partner graduate school.",
          "**December**: the university sends a nomination letter to the foundation.",
          "**January**: interview with the foundation.",
          "**February**: results announced; the scholarship is awarded in **March**."
        ]
      },
      {
        "heading": "What to check before applying for POSCO",
        "paragraphs": [
          "The foundation's two pages list **different numbers of awards** (about 20 and about 50) and different application windows, so ask the international office of the university you plan to apply to whether it is on that year's nomination list. Foundation contact: asiafellowship@postf.org."
        ]
      }
    ],
    "faq": [
      {
        "q": "Is the POSCO scholarship fully funded?",
        "a": "Yes. It covers **full tuition**, **1,000,000 won/month** in living costs, a settling-in allowance and health insurance."
      },
      {
        "q": "Can I apply for the POSCO scholarship directly?",
        "a": "No. Applicants must be **accepted and nominated by a partner university** to the foundation."
      },
      {
        "q": "Does the POSCO scholarship cover an MBA?",
        "a": "No. It is open to all fields **except MBA**."
      }
    ]
  },
  "kinh-nghiem-do-hoc-bong-gks": {
    "title": "GKS scholarship tips from Vietnamese winners: 8 lessons",
    "description": "Vietnamese GKS winners explain how they prepared: start six months early, make the Study Plan and essay the core, and cover thin extracurriculars with research.",
    "sections": [
      {
        "paragraphs": [
          "Vietnamese students who won GKS share a few habits: they **started preparing about 6 months in advance**, treated the **Study Plan and Personal Statement** as the decisive part, and used **research and awards** to make up for thin extracurriculars. Below are 8 concrete lessons, drawn from accounts published in newspapers and on university websites."
        ]
      },
      {
        "heading": "Who shared their experience?",
        "paragraphs": [],
        "items": [
          "**Nguyen Tien Huy**, valedictorian of the University of Languages and International Studies (ULIS, VNU Hanoi), GPA 3.88/4, **TOPIK 6 (283/300)**, won a GKS master's scholarship at **Yonsei**.",
          "**Nguyen Tuan Hoa**, salutatorian of the same cohort, GPA 3.85/4, **TOPIK 6 (278/300)**, won a GKS master's scholarship at **Busan University of Foreign Studies**.",
          "**Van Nu Ai Le**, an alumna of the University of Foreign Language Studies (University of Danang), won a GKS master's in Korean language education at **Ewha** despite few extracurriculars.",
          "**Dr. Thanh Mai**, who won GKS twice (master's and doctorate)."
        ]
      },
      {
        "heading": "8 lessons from GKS winners",
        "paragraphs": [],
        "items": [
          "**Start about 6 months early.** Ai Le began in June 2023 for the March 2024 intake.",
          "**Write down every requirement and deadline** in one notebook, split by stage (Dr. Thanh Mai).",
          "**The Study Plan and Personal Statement are the core**: answer clearly why this field, why this university, and what you will do after graduating.",
          "**Write long, then cut.** Tien Huy wrote a 4-page essay against a 3-page limit, got feedback from someone experienced, then trimmed it to 2 pages.",
          "**Open with one sentence that shows who you are.** Tuan Hoa opened his essay with the idea that he was born to be a teacher.",
          "**If extracurriculars are thin, make up for it with research and awards** from your university, as Ai Le did.",
          "**Choose a university that fits your field and research direction**, and read the guidelines for the exact year you apply.",
          "**Prepare to be rejected** and follow the experience of those ahead of you, for example in the Facebook group \"KGSP Vietnam\"."
        ]
      },
      {
        "heading": "How much does TOPIK matter for GKS?",
        "paragraphs": [
          "Both GKS winners from ULIS had **TOPIK 6**. TOPIK is not required at application, but a high score shows you can follow a Korean-taught program, and after the language year you still need **TOPIK 3** to enter your major."
        ]
      }
    ],
    "faq": [
      {
        "q": "How early should I prepare a GKS application?",
        "a": "Winners usually advise starting **about 6 months** before the deadline."
      },
      {
        "q": "Can I win GKS with few extracurriculars?",
        "a": "Yes. You can compensate with **research, awards** and a clear **Study Plan**, as in Van Nu Ai Le's case."
      }
    ]
  },
  "ska-la-gi": {
    "title": "SKA vs TOPIK: what the free Sejong Korean test is",
    "description": "SKA (Sejong Korean Language Assessment) is a free Korean test run since 2022 that covers listening, reading, writing and speaking. How it compares with TOPIK.",
    "sections": [
      {
        "paragraphs": [
          "**SKA (Sejong Korean Language Assessment)** is a Korean proficiency test run by the **King Sejong Institute Foundation** since **2022**. The test is **free** and assesses **listening, reading, writing and speaking** in a single sitting, with a focus on everyday and workplace communication. However, SKA is **recognised by fewer universities than TOPIK**."
        ]
      },
      {
        "heading": "How is SKA different from TOPIK?",
        "paragraphs": [],
        "table": {
          "head": [
            "",
            "SKA",
            "TOPIK"
          ],
          "rows": [
            [
              "Organiser",
              "King Sejong Institute Foundation",
              "NIIED (Korean Ministry of Education)"
            ],
            [
              "Skills",
              "Listening, reading, writing, **speaking** in one test",
              "Listening, reading (+ writing in TOPIK II); speaking tested separately"
            ],
            [
              "Fee",
              "**Free**",
              "40,000–95,000 won in Korea"
            ],
            [
              "Content",
              "Everyday and workplace communication",
              "Academically oriented"
            ],
            [
              "Recognition",
              "Some universities and employers",
              "**Most Korean universities**"
            ]
          ]
        }
      },
      {
        "heading": "What sections does the SKA have?",
        "paragraphs": [
          "According to a report on the SKA sitting held in Tehran (September 2026):"
        ],
        "items": [
          "**Listening: 50 questions** and **reading: 50 questions**, 50 minutes each.",
          "**Writing: 5 questions** in 50 minutes.",
          "**Speaking** is tested on a separate day."
        ]
      },
      {
        "heading": "Where and when can you take SKA?",
        "paragraphs": [
          "SKA is held at **more than 70 King Sejong Institutes** worldwide and at some other official test centres. In 2026 there are **3 sittings** (14 March, 6 June and 5 September); the 2027 schedule has not been announced. In 2025 there were **6,424 candidates**, nearly three times the first year (2,207). Register through the official site ska.ksif.or.kr; test centres in Vietnam vary by sitting."
        ]
      },
      {
        "heading": "Which universities recognise SKA?",
        "paragraphs": [
          "According to Korea JoongAng Daily, of the 10 largest universities in Seoul, **all 10 accept TOPIK** but only **Korea University and Kyung Hee University** accept SKA. The Sejong Foundation also has agreements with organisations such as Yonsei Global Leaders College, KOTRA and Daekyo."
        ]
      },
      {
        "heading": "Should you take SKA?",
        "paragraphs": [
          "SKA is good for **checking your level for free**, especially speaking, or when the university or company you are targeting **accepts SKA**. If you need a certificate for **studying abroad, a visa or exemption from the high school graduation exam (THPT)**, take **TOPIK**, which is far more widely recognised."
        ]
      }
    ],
    "faq": [
      {
        "q": "What does SKA stand for?",
        "a": "**Sejong Korean Language Assessment**, the Korean test run by the King Sejong Institute Foundation."
      },
      {
        "q": "Is there a fee for SKA?",
        "a": "No, SKA is **free**."
      },
      {
        "q": "Can SKA replace TOPIK for studying in Korea?",
        "a": "Only at some universities such as **Korea University and Kyung Hee University**. Most still require TOPIK."
      }
    ]
  },
  "de-thi-tieng-han-thpt": {
    "title": "Korean high school graduation exam papers and answer keys",
    "description": "Korean papers for Vietnam's high school graduation exam (THPT): the 2021 sample paper, official 2025 and 2026 papers with answer keys, plus TOPIK exemption.",
    "sections": [
      {
        "paragraphs": [
          "**Korean** is one of the foreign languages offered in Vietnam's high school graduation exam (THPT), tested with **multiple-choice** questions; since the 2025 exam the paper has **40 questions**. This page collects the **2021 sample paper**, the **official 2025 and 2026 papers with answer keys**, and reference papers. Students with **TOPIK level 3 or above** can also be **exempted** from the foreign language exam for graduation purposes."
        ]
      },
      {
        "heading": "Korean graduation exam papers by year",
        "paragraphs": [
          "The papers and answer keys are published by the Ministry of Education and Training (MOET) and reposted by the sites below (links in the Sources section):"
        ],
        "table": {
          "head": [
            "Year",
            "Paper type",
            "Where to view"
          ],
          "rows": [
            [
              "2026",
              "Official paper + answer key",
              "Giap Phu, VnDoc"
            ],
            [
              "2026",
              "Reference paper",
              "VietJack"
            ],
            [
              "2025",
              "Official paper + answer key (code 1701–1748)",
              "Giap Phu, VnDoc"
            ],
            [
              "2021",
              "Ministry sample paper + answer key",
              "SOFL"
            ]
          ]
        }
      },
      {
        "heading": "Structure of the Korean graduation exam",
        "paragraphs": [],
        "items": [
          "**40 multiple-choice questions** with 4 options (the 2026 key has 40 questions).",
          "MOET kept the **structure, weighting and difficulty spread in 2026 the same as 2025**.",
          "Since 2025, foreign languages are an **elective**: candidates sit maths, literature and 2 electives."
        ]
      },
      {
        "heading": "How to prepare for the Korean graduation exam",
        "paragraphs": [],
        "items": [
          "**Do the official 2025 and 2026 papers first**, because they match the current format; use the 2021 paper for extra practice.",
          "**Note down the vocabulary and grammar you got wrong** after each paper and review with spaced-repetition flashcards.",
          "**Time yourself** when practising to get used to the pace.",
          "If you are doing well, consider **taking TOPIK II to level 3** so you can be **exempted** from the foreign language exam."
        ]
      }
    ],
    "faq": [
      {
        "q": "How many questions are on the Korean graduation exam?",
        "a": "Since the 2025 exam the paper has **40 multiple-choice questions**."
      },
      {
        "q": "Do I still have to sit the Korean exam if I have TOPIK?",
        "a": "With **TOPIK level 3 or above** you are **exempted** from the foreign language exam for graduation (from 24 April 2026), but it is not converted into a score of 10."
      },
      {
        "q": "Where can I find the Korean sample paper?",
        "a": "The 2021 MOET sample paper comes with an answer key; the official 2025 and 2026 papers are reposted on sites such as Giap Phu and VnDoc."
      }
    ]
  },
  "topik-3-mien-thi-ngoai-ngu-tot-nghiep-thpt": {
    "title": "TOPIK Level 3 Exempts You From Vietnam's English Exam",
    "description": "From 24 April 2026, a TOPIK Level 3 certificate exempts Vietnamese students from the foreign language test in the high school graduation exam (THPT).",
    "sections": [
      {
        "paragraphs": [
          "Students with a **TOPIK Level 3 certificate or higher** are **exempt from the foreign language test** when their high school graduation (THPT) is assessed, effective **24 April 2026** under **Circular 13/2026/TT-BGDDT**. TOPIK joins English certificates such as VEPT on the list, which now holds 22 certificates."
        ]
      },
      {
        "heading": "Who qualifies for the TOPIK foreign language exemption?",
        "paragraphs": [],
        "items": [
          "Candidates holding a valid **TOPIK Level 3 or higher** certificate (that is, TOPIK II with 120/300 points or more).",
          "A TOPIK certificate is valid for **2 years** from the date results are announced, so you need to count back from your test date to make sure it is still valid in graduation season.",
          "The exemption is optional: you **can still sit the foreign language test**, and in that case the test score is what counts for graduation."
        ]
      },
      {
        "heading": "Does the exemption convert to a score of 10?",
        "paragraphs": [
          "**No.** Since the 2025 high school graduation exam, candidates exempted from the foreign language test **no longer receive a converted score of 10** toward their graduation result as they did before."
        ]
      },
      {
        "heading": "Can TOPIK be used for university admission?",
        "paragraphs": [
          "The exemption applies **only to high school graduation (THPT)**. The certificate is **not automatically converted** for university admission; each university decides whether it accepts TOPIK and how it converts the score, so check the admission plan of the school you are targeting."
        ]
      },
      {
        "heading": "Why was TOPIK added to the list?",
        "paragraphs": [
          "Vietnam has **more TOPIK candidates than any country outside Korea**: in 2025, **85,896** Vietnamese registered out of 566,665 candidates worldwide, according to the Korea Times. The same report says Vietnam is the second country abroad, after Hong Kong, to fold TOPIK into its school exam system this way."
        ]
      },
      {
        "heading": "Which TOPIK test should grade 11 and 12 students take?",
        "paragraphs": [
          "The high school graduation exam (THPT) takes place in **late June**. To have a certificate in time, sit a paper-based (PBT) test the year before, or the **April** test in the same year (in 2026, the 105th test is on 12 April with results on 29 May). Certificates last 2 years, so a test taken as early as grade 11 still works."
        ]
      }
    ],
    "faq": [
      {
        "q": "Which TOPIK level exempts me from the high school graduation exam (THPT)?",
        "a": "You need **TOPIK Level 3 or higher**, meaning at least **120 points** on the TOPIK II test."
      },
      {
        "q": "Does TOPIK Level 2 qualify for the exemption?",
        "a": "No. Level 2 belongs to TOPIK I; the list requires **Level 3 or higher**."
      },
      {
        "q": "When does the TOPIK foreign language exemption start?",
        "a": "From **24 April 2026**, under Circular 13/2026/TT-BGDDT amending the high school graduation exam regulations."
      },
      {
        "q": "If I am exempt, how is my foreign language score calculated?",
        "a": "It is not converted to a score of 10. If you want a score, you can still choose to sit the foreign language test."
      }
    ]
  },
  "topik-thay-doi-2029-ai-thi-tai-nha": {
    "title": "TOPIK in 2029: AI Questions, AI Grading, At-Home Tests",
    "description": "Korea plans to move TOPIK onto an AI-based digital platform by 2029, with AI-generated questions, preliminary AI grading and at-home tests for lower levels.",
    "sections": [
      {
        "paragraphs": [
          "On **29 September 2026**, Korea's Ministry of Education and NIIED announced a plan to put **TOPIK on an AI-based digital platform in 2029**: AI generates questions, grades Writing and Speaking answers on a preliminary basis before human raters, and allows **at-home testing** for lower levels. The roadmap is preparation in 2027, a **pilot in 2028**, and rollout in 2029. The current test format stays unchanged until then."
        ]
      },
      {
        "heading": "What will change in TOPIK?",
        "paragraphs": [],
        "items": [
          "**AI generates questions** for each level, checking them against past papers and predicting difficulty.",
          "**AI grades Writing and Speaking on a preliminary basis**, after which **human raters still review** the answers.",
          "**At-home testing** (like the at-home TOEFL), starting with **lower-level tests that are not used for university admission or visas**, proctored with facial recognition and eye tracking.",
          "A panel of experts will draft the new test framework **before June 2027**. Options under review include merging the intermediate and advanced levels, expanding the Writing and Speaking sections, and adding a test for younger learners."
        ]
      },
      {
        "heading": "Why does TOPIK have to change?",
        "paragraphs": [
          "Candidate numbers are rising fast, while the current framework dates from 2014:"
        ],
        "table": {
          "head": [
            "Year",
            "Candidates"
          ],
          "rows": [
            [
              "2023",
              "421,812"
            ],
            [
              "2024",
              "493,287"
            ],
            [
              "2025",
              "566,665"
            ],
            [
              "2026 (to September)",
              "564,606"
            ]
          ]
        },
        "items": [
          "Korea's Ministry of Education expects **more than 1 million candidates by 2030**.",
          "TOPIK is held in **94 countries**, with 15 test rounds a year (paper, computer and speaking tests)."
        ]
      },
      {
        "heading": "Should current TOPIK candidates worry?",
        "paragraphs": [
          "**Not yet.** The 2027 test rounds still follow the current structure: TOPIK I covers Listening and Reading; TOPIK II covers Listening, Writing and Reading. The new plan applies from 2029 and awaits an official framework. Practising with released past papers remains the closest preparation until then."
        ]
      }
    ],
    "faq": [
      {
        "q": "When will TOPIK use AI grading?",
        "a": "Under the plan, **from 2029**, after a pilot year in 2028. AI only grades on a preliminary basis; human raters still review."
      },
      {
        "q": "Can I take TOPIK at home?",
        "a": "The plan includes a **TOPIK Home Test**, rolled out gradually from lower-level tests **not used for admission or visas**. No specific start date has been set."
      },
      {
        "q": "Will the 2027 TOPIK test change?",
        "a": "No. 2027 keeps the current structure; major changes are expected from 2029."
      }
    ]
  },
  "gian-lan-topik-cam-thi-5-nam": {
    "title": "TOPIK Cheating: 5-Year Bans, Penalties and Banned Items",
    "description": "Proxy test-taking, leaked papers and AI glasses can now bring a five-year TOPIK ban. The banned items, penalties and ID rules taking effect in 2027.",
    "sections": [
      {
        "paragraphs": [
          "From **2027**, serious TOPIK cheating such as **taking the test for someone else, leaking exam papers or using forged documents** brings a **5-year testing ban** (proxy test-taking previously drew a 4-year ban). During the ban, candidates also **cannot use TOPIK results to apply to schools**. Reported cheating cases rose from **331 (2021) to 606 (2025)**."
        ]
      },
      {
        "heading": "Which offence brings which ban?",
        "paragraphs": [],
        "table": {
          "head": [
            "Offence",
            "Penalty"
          ],
          "rows": [
            [
              "Taking the test for someone else",
              "**5-year** testing ban"
            ],
            [
              "Leaking exam papers",
              "**5-year** testing ban"
            ],
            [
              "Using forged identity documents",
              "**5-year** testing ban"
            ],
            [
              "Using AI devices during the test to cheat",
              "**5-year** testing ban"
            ],
            [
              "Bringing AI devices (glasses, earbuds, etc.)",
              "**2-year** testing ban"
            ]
          ]
        }
      },
      {
        "heading": "What may I not bring into the TOPIK test room?",
        "paragraphs": [
          "Under NIIED's notice for the 110th test, the following devices **must not be brought into the test room** and must be handed to the proctor before the test starts; keeping them or stashing them separately can be treated as cheating, even during breaks:"
        ],
        "items": [
          "**All wristwatches** (both analogue and digital) and **smartwatches**.",
          "**Smart glasses**, **earbuds or headphones**, **power banks**, **e-cigarettes** and any other electronic or communication devices."
        ]
      },
      {
        "heading": "What changed for TOPIK ID documents?",
        "paragraphs": [
          "Korea plans to **accept only physical passports and physical alien registration cards**, and to install extra signal detectors to catch AI glasses and earbuds. For tests in Korea, the **English name on the admission ticket must match your ID exactly**; even a partial mismatch means you cannot sit the test. For tests in Vietnam, follow IIG Vietnam's instructions for each round."
        ]
      },
      {
        "heading": "Why is Korea cracking down on TOPIK cheating?",
        "paragraphs": [
          "TOPIK matters more and more for **study abroad, visas and jobs**, so cheating has grown too: in July 2026, Korean police arrested more than 10 people for taking tests for others or using earbuds to cheat; the year before, a candidate was caught using smart glasses. NIIED also warns that social media ads promising to \\\"take the test for you\\\" or \\\"guarantee a pass\\\" are scams and a violation of the law."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is the penalty for proxy test-taking in TOPIK?",
        "a": "A **5-year testing ban** from 2027 (previously 4 years), and you cannot use TOPIK results in applications while the ban lasts."
      },
      {
        "q": "Can I bring a watch into the TOPIK test room?",
        "a": "No. All watches, including analogue ones, must be handed to the proctor before the test starts."
      },
      {
        "q": "When does the 5-year ban rule take effect?",
        "a": "From **2027**, after Korea amended the enforcement decree of the Higher Education Act. No specific date has been set."
      }
    ]
  },
  "topik-la-gi": {
    "title": "What Is TOPIK? Levels, Scores, Fees and Validity",
    "description": "TOPIK is Korea's official Korean proficiency test, split into TOPIK I (levels 1-2) and TOPIK II (levels 3-6). Scores, formats, fees and validity explained.",
    "sections": [
      {
        "paragraphs": [
          "**TOPIK** (Test of Proficiency in Korean, 한국어능력시험) is the official Korean proficiency test for non-native speakers, run since 1997 by the **National Institute for International Education (NIIED)** of Korea. The test splits into **TOPIK I** (levels 1-2) and **TOPIK II** (levels 3-6); a certificate is valid for **2 years**."
        ]
      },
      {
        "heading": "How many TOPIK levels are there, and what score passes?",
        "paragraphs": [
          "You do not pick a level when you register; you pick **the TOPIK I or TOPIK II test**, and the level is set by your total score:"
        ],
        "table": {
          "head": [
            "Test",
            "Level",
            "Score",
            "Proficiency"
          ],
          "rows": [
            [
              "TOPIK I",
              "**Level 1**",
              "80-139 / 200",
              "Beginner"
            ],
            [
              "TOPIK I",
              "**Level 2**",
              "140-200 / 200",
              "Beginner"
            ],
            [
              "TOPIK II",
              "**Level 3**",
              "120-149 / 300",
              "Intermediate"
            ],
            [
              "TOPIK II",
              "**Level 4**",
              "150-189 / 300",
              "Intermediate"
            ],
            [
              "TOPIK II",
              "**Level 5**",
              "190-229 / 300",
              "Advanced"
            ],
            [
              "TOPIK II",
              "**Level 6**",
              "230-300 / 300",
              "Advanced"
            ]
          ]
        }
      },
      {
        "heading": "What sections does the TOPIK test have?",
        "paragraphs": [],
        "items": [
          "**TOPIK I**: 30 Listening and 40 Reading questions, all multiple choice, 100 minutes.",
          "**TOPIK II**: 50 Listening questions, **4 Writing questions** (questions 51-54) and 50 Reading questions; each section is worth 100 points, sat in two sessions (110 minutes and 70 minutes)."
        ]
      },
      {
        "heading": "How do paper (PBT) and computer (IBT) tests differ?",
        "paragraphs": [],
        "items": [
          "**PBT** is the paper test; results come in about **6-8 weeks**.",
          "**IBT** is the computer test, held at IIG test centres in Vietnam; results come in about **3 weeks**.",
          "There is also a **Speaking test (말하기 평가)**, currently held only in Korea."
        ]
      },
      {
        "heading": "How much does TOPIK cost?",
        "paragraphs": [
          "In Korea, the paper test fee for the 110th round is **40,000 won (TOPIK I)** and **55,000 won (TOPIK II)**. In Vietnam, the fee is announced by **IIG Vietnam** when registration opens for each round and is charged in VND."
        ]
      },
      {
        "heading": "What is TOPIK used for?",
        "paragraphs": [],
        "items": [
          "**Studying in Korea**: university programs usually require **TOPIK Level 3 or higher**.",
          "**Exemption from the foreign language test in Vietnam's high school graduation exam (THPT)** with **TOPIK Level 3 or higher** (from 24 April 2026).",
          "Applying for a **visa, permanent residence or a job** in Korea, or working for a Korean company in Vietnam."
        ]
      }
    ],
    "faq": [
      {
        "q": "How many points is TOPIK Level 3?",
        "a": "TOPIK Level 3 is **120 to 149 points** on the TOPIK II test (out of 300)."
      },
      {
        "q": "How long is a TOPIK certificate valid?",
        "a": "**2 years** from the date results are announced."
      },
      {
        "q": "As a beginner, should I take TOPIK I or TOPIK II?",
        "a": "With about 6 months to a year of study, take **TOPIK I**. If you plan to study abroad or need Level 3 or higher, you must take **TOPIK II**."
      },
      {
        "q": "What does TOPIK stand for?",
        "a": "Test of Proficiency in Korean; in Korean, **한국어능력시험** (Korean language proficiency test)."
      }
    ]
  },
  "cach-viet-topik-cau-53-54": {
    "title": "TOPIK Writing Questions 53 and 54: 6 Mistakes That Cost Points",
    "description": "Questions 53 and 54 carry 80 of the 100 Writing points in TOPIK II. Hit the character count, never copy the prompt, use the written -da style, cover all points.",
    "sections": [
      {
        "paragraphs": [
          "The TOPIK II Writing section is worth 100 points, and **question 53 (30 points)** and **question 54 (50 points)** account for **80 of them**. These two questions usually lose points for the same mistakes: **writing too few characters**, **copying sentences from the prompt**, using the spoken **-yo/-seumnida** endings instead of the written **-da** style, and **missing a point** the prompt asks for."
        ]
      },
      {
        "heading": "What do questions 53 and 54 ask for?",
        "paragraphs": [],
        "table": {
          "head": [
            "Question",
            "Task type",
            "Length",
            "Points"
          ],
          "rows": [
            [
              "51, 52",
              "Fill in the blank",
              "One sentence per blank",
              "10 + 10"
            ],
            [
              "53",
              "Describe a chart and its data",
              "200–300 characters",
              "30"
            ],
            [
              "54",
              "Argumentative essay on a prompt",
              "600–700 characters",
              "50"
            ]
          ]
        }
      },
      {
        "heading": "6 mistakes that cost points on TOPIK Writing",
        "paragraphs": [],
        "items": [
          "**Writing too few characters.** An answer below the required length is marked down heavily even when the grammar is good. A recent post on r/Korean, relaying advice from the poster's mother, a TOPIK grader, said the same: answers that are too short often do not get read carefully.",
          "**Copying sentences straight from the prompt.** **Rephrase them in your own words**, even for simple ideas; copying the prompt shows no writing ability.",
          "**Using spoken endings.** Writing answers use the **written -da style (-nda/neunda)**, never -yo or -seumnida.",
          "**Missing a point.** Question 54 usually asks for 2–3 points; each one should get its own paragraph. Question 53 must cover every key figure and the trend in the chart.",
          "**No paragraphing.** A 600–700 character answer should have an introduction, 2–3 body paragraphs and a conclusion; graders read by structure.",
          "**Getting the squared manuscript paper (wongoji) wrong.** One character per box, indent the first box of each paragraph, and punctuation takes a box of its own."
        ]
      },
      {
        "heading": "How should you practise questions 53 and 54?",
        "paragraphs": [
          "Learn the **essay skeleton and linking phrases** first (for example “on the other hand”, “therefore”, “as shown here”), then write to prompts from tests already published and **time yourself** at about 50 minutes for the whole Writing section. After each answer, count the characters, check that you covered every point in the prompt, and note down unknown vocabulary for flashcard review."
        ]
      }
    ],
    "faq": [
      {
        "q": "How many characters should TOPIK question 54 be?",
        "a": "**600 to 700 characters**, written on squared manuscript paper (wongoji)."
      },
      {
        "q": "How many points is TOPIK question 53?",
        "a": "Question 53 is worth **30 points** and question 54 **50 points**; questions 51 and 52 are worth 10 points each."
      },
      {
        "q": "Can you use the -seumnida ending in TOPIK Writing?",
        "a": "No. Questions 53 and 54 use the **written -da style**; spoken endings are marked down."
      }
    ]
  },
  "nguoi-viet-thi-topik-nhieu-nhat": {
    "title": "Vietnam Leads TOPIK Test Takers Abroad: 85,896 in 2025",
    "description": "In 2025, 85,896 Vietnamese candidates sat TOPIK, the most of any country testing abroad. See the yearly candidate numbers and why Korean is booming in Vietnam.",
    "sections": [
      {
        "paragraphs": [
          "In 2025, **85,896 Vietnamese** candidates registered for TOPIK, **the most of any country that runs the test abroad**, and about **15%** of the 566,665 candidates worldwide, according to South Korea's Ministry of Education (via The Korea Times)."
        ]
      },
      {
        "heading": "How fast has the number of TOPIK candidates grown?",
        "paragraphs": [],
        "table": {
          "head": [
            "Year",
            "Candidates worldwide"
          ],
          "rows": [
            [
              "1997 (first test)",
              "under 3,000, in 4 countries"
            ],
            [
              "2018",
              "about 329,000"
            ],
            [
              "2023",
              "421,812"
            ],
            [
              "2024",
              "493,287"
            ],
            [
              "2025",
              "566,665"
            ]
          ]
        }
      },
      {
        "heading": "Why are more and more Vietnamese learning Korean?",
        "paragraphs": [],
        "items": [
          "**Study abroad**: Vietnam is one of the two largest senders of students to Korea, alongside China.",
          "**High school graduation**: from 24/04/2026, **TOPIK level 3** exempts students from the foreign language paper in the high school graduation assessment.",
          "**Schools**: Korean is taught at **169 schools** in Vietnam to about **33,000 pupils** (according to VnExpress).",
          "**Jobs**: Korean companies in Vietnam and labour programmes to Korea all require Korean language certificates."
        ]
      },
      {
        "heading": "Where should you start learning Korean to take TOPIK?",
        "paragraphs": [
          "Learn the **Hangul alphabet** in the first few days, then study a steady **5–10 new words a day** with spaced-repetition flashcards alongside beginner grammar. After about 6 months to a year of consistent study you can try **TOPIK I** with papers from tests already published."
        ]
      }
    ],
    "faq": [
      {
        "q": "How many people take TOPIK in Vietnam?",
        "a": "In 2025 there were **85,896** Vietnamese candidates, the most among countries that run the test outside Korea."
      },
      {
        "q": "How many people take TOPIK worldwide each year?",
        "a": "In 2025 there were **566,665** candidates; by September 2026 the figure had reached 564,606, and Korea expects it to pass 1 million by 2030."
      }
    ]
  },
  "lich-thi-topik-2027": {
    "title": "TOPIK 2027 Dates in Vietnam: Test and Result Days",
    "description": "TOPIK 2027 schedule: the first test in Vietnam is PBT 111 on 11/04/2027. Dates and result days for all five PBT tests, the IBT calendar, and test 110.",
    "sections": [
      {
        "paragraphs": [
          "The **TOPIK 2027 schedule** has been announced by NIIED: abroad there are **5 paper-based tests (PBT 111–115)**, the first on **11/04/2027** on the Asia regional schedule (which includes Vietnam). Test 110 on 10/01/2027 and IBT 17 on 20/02/2027 **run in Korea only**. Registration dates in Vietnam will be announced later by **IIG Vietnam**."
        ]
      },
      {
        "heading": "TOPIK 2027 dates in Vietnam (paper-based PBT)",
        "paragraphs": [
          "Under NIIED's 2027 overseas schedule notice (11/11/2026), the **Asia, parts of Europe and Oceania** region tests on **Sundays**. In 2026 Vietnam followed that regional schedule for all 5 PBT tests:"
        ],
        "table": {
          "head": [
            "Test",
            "Test date (Asia)",
            "Result date"
          ],
          "rows": [
            [
              "**TOPIK 111**",
              "Sunday 11/04/2027",
              "31/05/2027"
            ],
            [
              "**TOPIK 112**",
              "Sunday 16/05/2027",
              "24/06/2027"
            ],
            [
              "**TOPIK 113**",
              "Sunday 04/07/2027",
              "12/08/2027"
            ],
            [
              "**TOPIK 114**",
              "Sunday 17/10/2027",
              "09/12/2027"
            ],
            [
              "**TOPIK 115**",
              "Sunday 14/11/2027",
              "23/12/2027"
            ]
          ]
        },
        "items": [
          "NIIED will publish the **list of host countries and registration centres** in **January 2027**; in Vietnam the registration body is **IIG Vietnam**.",
          "**2027 registration dates in Vietnam are not out yet.** In 2026 IIG opened registration about **2–3 months before the test date** (for example test 105 on 12/04, registration 27/01–03/02), so test 111 will most likely open in **late January or early February 2027**."
        ]
      },
      {
        "heading": "Is TOPIK 110 (January 2027) held in Vietnam?",
        "paragraphs": [
          "No. **TOPIK 110** is held in Korea only. The official details from NIIED:"
        ],
        "items": [
          "Test date: **Sunday 10/01/2027**.",
          "Online registration in Korea: **08/12–14/12/2026**, split by region, 10:00–16:00 each day.",
          "Fee in Korea: **TOPIK I 40,000 won**, **TOPIK II 55,000 won**.",
          "Result date: **04/02/2027** (15:00 Korea time)."
        ]
      },
      {
        "heading": "TOPIK IBT 2027 schedule (computer-based)",
        "paragraphs": [
          "In 2027 there are **6 IBT tests** and 3 speaking tests. According to Korea JoongAng Daily, **IBT 17 (20/02/2027) runs in Korea only**, and the other 5 run both in Korea and abroad. The IBT 18–22 dates below come from aggregator sites; I have not been able to check them against the official IBT notice, and IIG has not announced the 2027 IBT schedule in Vietnam:"
        ],
        "table": {
          "head": [
            "Test",
            "Test date",
            "Note"
          ],
          "rows": [
            [
              "IBT 17",
              "20/02/2027",
              "Korea only"
            ],
            [
              "IBT 18",
              "20/03/2027",
              "Awaiting IIG confirmation"
            ],
            [
              "IBT 19",
              "12/06/2027",
              "Awaiting IIG confirmation"
            ],
            [
              "IBT 20",
              "28/08/2027",
              "Awaiting IIG confirmation"
            ],
            [
              "IBT 21",
              "23/10/2027",
              "Awaiting IIG confirmation"
            ],
            [
              "IBT 22",
              "27/11/2027",
              "Awaiting IIG confirmation"
            ]
          ]
        }
      },
      {
        "heading": "TOPIK test times in Vietnam",
        "paragraphs": [
          "Times follow IIG Vietnam. Arriving after the reporting time means **you cannot enter the exam room**:"
        ],
        "table": {
          "head": [
            "Paper",
            "Test time",
            "Report before"
          ],
          "rows": [
            [
              "TOPIK I (PBT)",
              "09:40 – 11:20",
              "30 minutes"
            ],
            [
              "TOPIK II (PBT)",
              "12:50 – 16:20",
              "30 minutes"
            ],
            [
              "TOPIK I (IBT)",
              "09:30 – 10:40",
              "40 minutes"
            ],
            [
              "TOPIK II (IBT)",
              "13:00 – 15:05",
              "40 minutes"
            ]
          ]
        }
      },
      {
        "heading": "Which TOPIK test should you choose?",
        "paragraphs": [
          "Choose by **when you need the result**, not by the test date:"
        ],
        "items": [
          "**Paper-based (PBT)**: results come about **6–8 weeks** later (test 105 on 12/04, results 29/05).",
          "**Computer-based (IBT)**: results come about **3 weeks** later (IBT 12 on 21/03, results 10/04), which suits tight application deadlines.",
          "Applying for the September intake: aim for **PBT 111 or 112** so you have results before July; test 113 (results 12/08) is usually too late.",
          "Register **on the first day the portal opens**: in 2026 each test opened registration for only about a week."
        ]
      }
    ],
    "faq": [
      {
        "q": "Is the TOPIK 2027 schedule for Vietnam available yet?",
        "a": "NIIED has announced the 2027 PBT dates for the Asia region: **11/04, 16/05, 04/07, 17/10 and 14/11/2027**. The list of host countries comes out in January 2027; registration dates in Vietnam will be announced later by **IIG Vietnam**."
      },
      {
        "q": "When is the first TOPIK test in Vietnam in 2027?",
        "a": "Expected to be **TOPIK 111 on 11/04/2027**. Test 110 (10/01/2027) and IBT 17 (20/02/2027) are held in Korea only."
      },
      {
        "q": "How long does it take to get TOPIK results?",
        "a": "About **6–8 weeks** for paper-based tests and about **3 weeks** for computer-based (IBT) tests after the test date."
      },
      {
        "q": "Where do you register for TOPIK in Vietnam?",
        "a": "Online through **IIG Vietnam** (topik.iigvietnam.com) while each test's registration window is open; the fee is shown on the IIG page when you register."
      }
    ]
  },
  "lich-thi-topik-2026": {
    "title": "TOPIK 2026 Schedule in Vietnam: 10 Tests and Result Dates",
    "description": "TOPIK 2026 in Vietnam per IIG: five paper-based (PBT 105–109) and five computer-based (IBT 12–16) tests, with registration windows, result dates and test times.",
    "sections": [
      {
        "paragraphs": [
          "In 2026 Vietnam has **10 TOPIK tests**: 5 paper-based (**PBT 105–109**) and 5 computer-based (**IBT 12–16**), registered through **IIG Vietnam**. Every test **has already been held**; results are still pending for **PBT 108 (10/12)**, **IBT 16 (18/12)** and **PBT 109 (22/12/2026)**. The next test in Vietnam is PBT 111 on 11/04/2027."
        ]
      },
      {
        "heading": "TOPIK 2026 schedule in Vietnam",
        "paragraphs": [
          "According to **IIG Vietnam**'s table, every 2026 test has **closed registration**. The full schedule for both paper-based (PBT) and computer-based (IBT):"
        ],
        "table": {
          "head": [
            "Test",
            "Test date",
            "IIG registration",
            "Result date"
          ],
          "rows": [
            [
              "PBT 105",
              "12/04/2026",
              "27/01 – 03/02",
              "29/05/2026"
            ],
            [
              "PBT 106",
              "17/05/2026",
              "03/03 – 10/03",
              "25/06/2026"
            ],
            [
              "PBT 107",
              "05/07/2026",
              "14/04 – 21/04",
              "13/08/2026"
            ],
            [
              "PBT 108",
              "18/10/2026",
              "08/07 – 15/07",
              "**10/12/2026**"
            ],
            [
              "PBT 109",
              "15/11/2026",
              "19/08 – 26/08",
              "**22/12/2026**"
            ],
            [
              "IBT 12",
              "21/03/2026",
              "06/01 – 12/01",
              "10/04/2026"
            ],
            [
              "IBT 13",
              "13/06/2026",
              "26/03 – 01/04",
              "03/07/2026"
            ],
            [
              "IBT 14",
              "12/09/2026",
              "25/06 – 01/07",
              "02/10/2026"
            ],
            [
              "IBT 15",
              "24/10/2026",
              "04/09 – 09/09",
              "13/11/2026"
            ],
            [
              "IBT 16",
              "28/11/2026",
              "17/09 – 23/09",
              "**18/12/2026**"
            ]
          ]
        }
      },
      {
        "heading": "TOPIK test times in Vietnam",
        "paragraphs": [
          "Times follow IIG Vietnam. Arriving after the reporting time means **you cannot enter the exam room**:"
        ],
        "table": {
          "head": [
            "Paper",
            "Test time",
            "Report before"
          ],
          "rows": [
            [
              "TOPIK I (PBT)",
              "09:40 – 11:20",
              "30 minutes"
            ],
            [
              "TOPIK II (PBT)",
              "12:50 – 16:20",
              "30 minutes"
            ],
            [
              "TOPIK I (IBT)",
              "09:30 – 10:40",
              "40 minutes"
            ],
            [
              "TOPIK II (IBT)",
              "13:00 – 15:05",
              "40 minutes"
            ]
          ]
        }
      }
    ],
    "faq": [
      {
        "q": "How many TOPIK tests does Vietnam have in 2026?",
        "a": "**10**: 5 paper-based tests (PBT 105–109) and 5 computer-based tests (IBT 12–16)."
      },
      {
        "q": "When are TOPIK 109 results released?",
        "a": "TOPIK 109 results (test on 15/11/2026) are released on **22/12/2026**."
      },
      {
        "q": "Are TOPIK 104 and IBT 11 held in Vietnam?",
        "a": "No. TOPIK 104 (11/01/2026) and IBT 11 (28/02/2026) run in Korea only."
      }
    ]
  },
  "tong-hop-de-thi-topik-cac-ky": {
    "title": "Past TOPIK exams with answers: 12 sets of TOPIK I and II",
    "description": "All 12 published TOPIK I and TOPIK II exams, from exam 35 (2014) to exam 102 (2025), with answer keys and audio, paper structure and pass scores per level.",
    "sections": [
      {
        "paragraphs": [
          "There are currently **12 published TOPIK exams** in the current format, from **exam 35 (2014)** to **exam 102 (2025)**. Each session includes both **TOPIK I** (levels 1–2) and **TOPIK II** (levels 3–6), with answer keys and audio files. Below: the table of sessions, the paper structure, the score needed for each level, and a sensible order to work through them."
        ]
      },
      {
        "heading": "Which TOPIK exams have actually been released?",
        "paragraphs": [
          "The table lists them newest to oldest. A session missing from the table has not had its paper released. All of them can be practised directly on HaechiVN, with marking and answer keys:"
        ],
        "table": {
          "head": [
            "Exam",
            "Year",
            "TOPIK I",
            "TOPIK II (multiple choice)"
          ],
          "rows": [
            [
              "Exam 102",
              "2025",
              "70 questions",
              "100 questions"
            ],
            [
              "Exam 96",
              "2024",
              "70 questions",
              "100 questions"
            ],
            [
              "Exam 91",
              "2023",
              "70 questions",
              "100 questions"
            ],
            [
              "Exam 83",
              "2022",
              "70 questions",
              "100 questions"
            ],
            [
              "Exam 64",
              "2019",
              "70 questions",
              "100 questions"
            ],
            [
              "Exam 60",
              "2018",
              "70 questions",
              "100 questions"
            ],
            [
              "Exam 52",
              "2017",
              "70 questions",
              "100 questions"
            ],
            [
              "Exam 47",
              "2016",
              "70 questions",
              "100 questions"
            ],
            [
              "Exam 41",
              "2015",
              "70 questions",
              "100 questions"
            ],
            [
              "Exam 37",
              "2014",
              "70 questions",
              "100 questions"
            ],
            [
              "Exam 36",
              "2014",
              "70 questions",
              "100 questions"
            ],
            [
              "Exam 35",
              "2014",
              "70 questions",
              "100 questions"
            ]
          ]
        }
      },
      {
        "heading": "What sections do TOPIK I and TOPIK II contain?",
        "paragraphs": [
          "Since exam 35 the paper has kept the same frame, so **older exams are still usable** for practice ahead of the next sitting:"
        ],
        "items": [
          "**TOPIK I**: 70 multiple-choice questions (30 Listening, 40 Reading), 100 points per section, 200 in total, 100 minutes.",
          "**TOPIK II**: 50 Listening, **4 Writing** questions (51–54), 50 Reading, 100 points per section, 300 in total. Session 1 is Listening + Writing (110 minutes), session 2 is Reading (70 minutes).",
          "TOPIK II Writing: questions 51–52 fill a sentence into a gap, question 53 is a **200–300 word** description of a chart, question 54 is a **600–700 word** argumentative essay."
        ]
      },
      {
        "heading": "How many points do you need for each TOPIK level?",
        "paragraphs": [
          "The level is decided by your **total score** across the whole paper. When you finish a paper, add up the score and check this table to see which level you are at:"
        ],
        "table": {
          "head": [
            "Test",
            "Level",
            "Minimum score"
          ],
          "rows": [
            [
              "TOPIK I",
              "Level 1",
              "80 / 200"
            ],
            [
              "TOPIK I",
              "Level 2",
              "140 / 200"
            ],
            [
              "TOPIK II",
              "Level 3",
              "120 / 300"
            ],
            [
              "TOPIK II",
              "Level 4",
              "150 / 300"
            ],
            [
              "TOPIK II",
              "Level 5",
              "190 / 300"
            ],
            [
              "TOPIK II",
              "Level 6",
              "230 / 300"
            ]
          ]
        }
      },
      {
        "heading": "In what order should you practise TOPIK papers?",
        "paragraphs": [
          "Start with the **older papers** (exams 35–64) to get used to the question types, without a timer at first. Once they feel familiar, move on to **timed mock tests** at the real length using recent sessions. Keep the **newest papers** (exam 96, exam 102) for a final mock test before test day, because they are closest to how papers are written today."
        ]
      },
      {
        "heading": "How do you practise papers so your score actually moves?",
        "paragraphs": [
          "Doing lots of papers without reviewing your mistakes leaves your score almost flat. After each paper:"
        ],
        "items": [
          "Mark it and **log wrong answers by question type** (picture selection, grammar gap-fill, main idea…), so you know which type is weakest and can drill that one on its own.",
          "For Listening, **replay the questions you got wrong with the transcript**, not just the answer key.",
          "Put **vocabulary from the questions you got wrong** into flashcards and review it with spaced repetition, because most Reading mistakes come from not knowing the word.",
          "For Writing, practise questions 51–54 one at a time: 53 and 54 follow a fixed template, so learn the template first and only then write to the full word count."
        ]
      },
      {
        "heading": "Common mistakes when practising TOPIK papers",
        "paragraphs": [],
        "items": [
          "**Doing papers without correcting them**: ten papers with no review are worth less than three corrected properly.",
          "**Never timing yourself**: plenty of people get it right with unlimited time but run out of time on Reading in the exam room.",
          "**Skipping Writing** on TOPIK II: the four Writing questions are worth 100 points, as much as the entire Listening section.",
          "**Burning the new papers too early**: you are left with few unseen papers for a mock test close to test day."
        ]
      }
    ],
    "faq": [
      {
        "q": "Which is the most recent TOPIK exam with a released paper?",
        "a": "On the list above, the newest is **exam 102 (2025)**, with both TOPIK I and TOPIK II papers."
      },
      {
        "q": "Are past TOPIK papers released to the public?",
        "a": "Yes. **NIIED** (the body that runs TOPIK) publishes the paper, audio and answer key for **some sessions** on the official site topik.go.kr; not every session is released."
      },
      {
        "q": "Can old TOPIK papers (exams 35–64) still be used for practice?",
        "a": "Yes. Since **exam 35 (2014)** the paper has kept the same TOPIK I/TOPIK II structure and the same question types, so old papers still match the current test closely."
      },
      {
        "q": "What score do you need to pass TOPIK I?",
        "a": "TOPIK I reaches **level 1 at 80 points** and **level 2 at 140 points**, out of 200."
      },
      {
        "q": "What TOPIK II score gives level 3 or level 4?",
        "a": "TOPIK II reaches **level 3 at 120 points**, **level 4 at 150 points**, level 5 at 190 and level 6 at 230, out of 300."
      },
      {
        "q": "How long is a TOPIK certificate valid?",
        "a": "A TOPIK certificate is valid for **2 years** from the date the results are announced."
      }
    ]
  },
  "moi-ngay-hoc-bao-nhieu-tu-vung-tieng-han": {
    "title": "How many Korean words should you learn per day?",
    "description": "Beginners should start with 5–10 new words a day and review them in short bursts. Why a steady habit beats cramming, and how to set a daily limit on HaechiVN.",
    "sections": [
      {
        "paragraphs": [
          "New Korean learners should start with **around 5–10 new words a day**, reviewing them with flashcards on a **spaced repetition** schedule. The number sounds slow, but **keeping a daily rhythm** matters more: after 3 months of a steady 5 words a day you have met around 450 words, more than most people manage by cramming and quitting halfway."
        ]
      },
      {
        "heading": "Why does cramming a pile of words lead to quitting?",
        "paragraphs": [
          "Every new word from today comes back as a card to review in the days and weeks that follow. Learning 50 words in one sitting means reviewing most of them over the next few days, on top of each day's new words. The due cards pile up, every time you open the app it is a mountain of work, and the studying stops.",
          "Memory research points the same way: for the same study time, splitting it across several sessions with gaps in between holds up better than doing it all in one stretch. This is the **spacing effect**, summarised from hundreds of experiments in the 2006 review by Cepeda and colleagues."
        ]
      },
      {
        "heading": "Review briefly, many times a day",
        "paragraphs": [
          "Instead of reviewing 100 cards in one go, split them into **several rounds of 5–10 cards**. A short round takes a couple of minutes, so it is easy to start and quick to finish, and you feel like opening the app again when you have a spare moment.",
          "Every review is a self-test: look at the word, try to recall the meaning, then flip the card. **Trying to retrieve it (retrieval practice)** produces better retention than rereading, per the experiment by Roediger and Karpicke (2006)."
        ]
      },
      {
        "heading": "Setting a new-word limit on HaechiVN",
        "paragraphs": [
          "On the Study screen, tap the **limit box** to adjust the number of new words and review cards per day. The \"Default per day\" line applies to every day, while \"Extra for today\" only adds to today and drops back to the default tomorrow.",
          "To begin with, **set 5 new words a day**. Once daily review has become a habit and the due count each day still feels light, raise it gradually to 10 or 15."
        ]
      }
    ],
    "faq": [
      {
        "q": "How many Korean words should I learn per day?",
        "a": "Beginners should start with **5–10 new words a day**. Once reviews are steady and the daily due count still feels light, you can go up to 10–15 words."
      },
      {
        "q": "Is it OK to learn 50 words in a single day?",
        "a": "It is fine for one day, but hard to sustain: every new word becomes a card to review on later days, so cramming makes the review load grow fast and makes quitting likely."
      },
      {
        "q": "What happens if I miss a day of reviews?",
        "a": "Due cards are kept. On HaechiVN, **the most overdue cards are brought up first**, so you just come back and carry on rather than starting over."
      }
    ]
  },
  "lap-lai-ngat-quang-la-gi": {
    "title": "Spaced repetition: what it is and how to schedule reviews",
    "description": "Spaced repetition means reviewing a word just as you are about to forget it, with the gap growing each time. HaechiVN uses FSRS to schedule each card.",
    "sections": [
      {
        "paragraphs": [
          "**Spaced repetition** is a method of reviewing something just as you are about to forget it, with the **gap between reviews getting longer each time**: 1 day, then a few days, then a few weeks. Instead of reviewing every word every day, you review only the ones you are about to forget, so you remember longer with fewer reviews."
        ]
      },
      {
        "heading": "What is the forgetting curve?",
        "paragraphs": [
          "In 1885 the psychologist Hermann Ebbinghaus taught himself nonsense syllables and measured how much he still remembered after various intervals. The result is the **forgetting curve**: most new information is lost in the first hours and days, after which the rate of forgetting slows down.",
          "Ebbinghaus also found that **each relearning made the information fade more slowly** than the time before. That is the foundation of spaced repetition."
        ]
      },
      {
        "heading": "Why is spaced practice more effective than cramming?",
        "paragraphs": [
          "For the same total study time, splitting it into **several sessions with gaps in between produces longer retention** than doing it in one block. The effect has been verified in hundreds of experiments, summarised in the 2006 review by Cepeda and colleagues in Psychological Bulletin.",
          "The best gap depends on how long you want to remember something: the longer the target, the longer the gap between reviews should be. Working that out per word is impossible, which is why you need a scheduling algorithm."
        ]
      },
      {
        "heading": "How does the FSRS algorithm schedule reviews?",
        "paragraphs": [
          "**FSRS (Free Spaced Repetition Scheduler)** is an open-source spaced repetition algorithm, built into Anki since version 23.10. FSRS tracks each card with three numbers: the card's **difficulty**, its **stability** (how long the memory lasts) and its **retrievability** at the present moment.",
          "After each review you grade how well you recalled it. FSRS updates those three numbers and picks the next review date, at the point where retrievability is about to drop below your target."
        ]
      },
      {
        "heading": "How does HaechiVN apply spaced repetition?",
        "paragraphs": [
          "**HaechiVN uses FSRS** to calculate the review date for each card, so each day you simply open the app and review the cards that are due. The most overdue cards are brought up first.",
          "In many decks each word has two cards: a **word-to-meaning card** and a **type-the-word card**. The two are scheduled separately, so a word you can recognise but cannot yet write comes back sooner."
        ]
      }
    ],
    "faq": [
      {
        "q": "How is spaced repetition different from rote memorisation?",
        "a": "Rote memorisation tends to repeat many times within one session. Spaced repetition spreads the reviews across days with **growing gaps**, so you remember longer for the same study time."
      },
      {
        "q": "How is FSRS different from Anki's older SM-2 algorithm?",
        "a": "SM-2 uses a fixed formula to multiply the review interval. FSRS models each card's memory with difficulty, stability and retrievability, then picks the next date from your target recall level."
      },
      {
        "q": "Do I need to review every day?",
        "a": "It is best to open the app daily to clear the due cards; it usually takes only a few minutes. If you skip a day the cards are still waiting; just come back and continue."
      }
    ]
  },
  "thi-cu-han-quoc-va-ai": {
    "title": "Korea's 2026 CSAT: 111 cheating cases and a minister's exit",
    "description": "Korea's 2026 수능 (CSAT) logged 111 device violations, smart glasses included, and the minister resigned. What happened, and what TOPIK sitters should know.",
    "sections": [
      {
        "paragraphs": [
          "Korea's 2026 university entrance exam, the **수능** (CSAT), held on **19/11/2026**, recorded **111 cases of electronic-device rule violations**. That is an unprecedented number, and most were not caught by invigilators' eyes but by a nationwide emergency alert system.",
          "The fallout was political: **Education Minister Choi Kyo-jin (최교진) resigned on 22/11**, taking responsibility for not being ready for a wave of cheating with AI devices."
        ]
      },
      {
        "heading": "How were the 111 violations found?",
        "paragraphs": [
          "The figures, published on 20/11, are broken down by detection method, and the notable part is that most cases surfaced through an **emergency text message** sent to every phone in the exam area, forcing any connected device to emit sound."
        ],
        "table": {
          "head": [
            "Detection method",
            "Cases",
            "Note"
          ],
          "rows": [
            [
              "Nationwide emergency text message",
              "54",
              "Sent in three waves during exam hours"
            ],
            [
              "Wi-Fi scanning and other measures",
              "52",
              "Not every device gives itself away"
            ],
            [
              "Caught in the act",
              "5",
              "Smart glasses, tiny cameras, wireless earbuds"
            ]
          ]
        }
      },
      {
        "heading": "Why are smart glasses so hard to block?",
        "paragraphs": [
          "Since October 2026, the Ministry of Education and the 평가원 (KICE) have issued guidance **banning smart glasses** from exam rooms, plus training material for invigilators on spotting devices. Invigilators are told to check candidates' **glasses frames** and even their **shirt buttons**.",
          "But today's smart glasses look almost identical to ordinary glasses, and pinhole cameras and bone-conduction earbuds can be hidden in hair or under a collar. A pair of glasses with a camera and a network connection is enough to send the paper out and receive answers back within seconds — faster than any traditional form of cheating."
        ]
      },
      {
        "heading": "Pressure from two earlier cases",
        "paragraphs": [
          "On **15/11**, the top scorer in the tax accounting exam admitted to cheating. That case is the main reason public opinion demanded device screening be extended to every national exam, not just the 수능.",
          "Days later, a top scorer in the LEET (law school admission test) was suspected of using AI, promised a livestream to rebut the claim, and was then found to have died. The story moved the debate over AI in exams from a technical question to one about ethics and the psychological pressure on candidates."
        ]
      },
      {
        "heading": "What does this mean for TOPIK test-takers?",
        "paragraphs": [
          "TOPIK is not a national entrance exam, but its rules on prohibited items are already strict: bringing an electronic device into the test room can get you **banned from the exam for up to 5 years**. Korea's general direction after November 2026 is tighter screening at every exam with legal weight."
        ],
        "items": [
          "**Leave your phone where instructed** before you enter the room, even if it is switched off.",
          "**No smartwatch, camera glasses or wireless earbuds** — even the tiny ones.",
          "**Read the notice from your test operator** (IIG Vietnam for candidates in Vietnam, NIIED for candidates in Korea).",
          "**Remember that TOPIK moves to AI** for item writing and scoring from 2029, so device rules will keep changing."
        ]
      }
    ],
    "faq": [
      {
        "q": "Are 111 violations a lot?",
        "a": "Very many compared with previous years, and more importantly the **detection method**: most came from emergency messages rather than invigilators spotting them, so the real number could be higher."
      },
      {
        "q": "Is a phone that is switched off still a problem in the exam room?",
        "a": "Yes. The rule counts **carrying the device**, not whether it is on. At TOPIK, bringing an electronic device can mean a ban of up to 5 years."
      },
      {
        "q": "Did the minister's resignation cancel the exam?",
        "a": "No. The 수능 was completed on 19/11 and scores were released on schedule. The resignation was about responsibility for preparation, not the exam result."
      }
    ]
  },
  "topik-cau-noi-du-hoc-viec-lam": {
    "title": "TOPIK is not just a test: visas, scholarships and jobs in Korea",
    "description": "TOPIK level 4 is becoming a key threshold: a visa plan that waives proof of funds, up to 3 years of job-seeking time, university scholarships and E-7-4 points.",
    "sections": [
      {
        "paragraphs": [
          "Most Korean learners think of TOPIK as something you fill into an application. But in Korea a TOPIK level is **administrative currency**: it converts into paperwork, residence time and even tuition money. The latest news from October 2026 shows the trend strengthening."
        ]
      },
      {
        "heading": "The 2026 visa plan: TOPIK 4급 waives proof of funds",
        "paragraphs": [
          "On **7/10/2026**, Korea's Ministry of Justice announced a study-abroad visa reform plan built around **strict screening up front, flexible management afterwards**. The headline for Vietnamese applicants: students with **TOPIK 4급** or a completed **KIIP level 4** would be **exempt from submitting proof of funds** when applying for a study visa.",
          "The plan also proposes splitting post-graduation job-seeking time (the **D-10** visa) by Korean proficiency, up to **3 years**, and revising part-time work rules for students. To be clear: this is **a plan in rollout**, with many items still awaiting detailed guidance — not a rule that applies from today."
        ]
      },
      {
        "heading": "Which TOPIK level is good for what?",
        "paragraphs": [
          "Higher is not automatically better for everything; each threshold opens a different set of rights. The table below covers the levels most often used in study and work applications."
        ],
        "table": {
          "head": [
            "Level",
            "Used for"
          ],
          "rows": [
            [
              "**TOPIK 2급**",
              "Minimum requirement for admission at many schools (varies by school)"
            ],
            [
              "**TOPIK 3급**",
              "Studying a degree in Korean at most universities; some university scholarships"
            ],
            [
              "**TOPIK 4급**",
              "The threshold in the new visa plan: no proof of funds; bigger university scholarships; many master's programmes"
            ],
            [
              "**TOPIK 5-6급**",
              "Full or partial university scholarships, teaching assistantships, office jobs"
            ]
          ]
        }
      },
      {
        "heading": "How does TOPIK open up scholarships?",
        "paragraphs": [
          "The **GKS** government scholarship does not require TOPIK at application, but **university scholarships** almost always scale with TOPIK level: each level adds a tuition discount, and many schools keep that rate in later terms if your grades hold.",
          "So the cheapest strategy for a beginner is to **reach level 4 before applying**, rather than applying with level 3 and paying full tuition in the first year."
        ]
      },
      {
        "heading": "How does TOPIK open up jobs?",
        "paragraphs": [
          "For skilled-worker visas, **E-7-4** uses a points system in which **Korean proficiency is one scoring item** alongside age, experience and skill. For graduates, D-10 is the job-seeking window, and the new plan is considering extending it for people with better Korean.",
          "One threshold few people notice: **KIIP level 4** (the social integration programme) is treated as equivalent to TOPIK 4급 in many policies, and for people planning to settle long term it also adds points."
        ]
      },
      {
        "heading": "A realistic path to level 4",
        "paragraphs": [
          "TOPIK II scores the total of three sections — listening, reading and writing; **level 4 is 150/300**. From zero, a learner putting in 1-1.5 hours a day consistently usually needs **6-9 months**; someone who already has level 2 gets there much faster."
        ],
        "items": [
          "**Vocabulary and grammar**: build to around 3,000 words plus intermediate grammar, reviewed with spaced-repetition cards.",
          "**Listening and reading**: practise real past papers by sitting, fixing what you get wrong instead of grinding through everything.",
          "**Writing**: questions 51-54 are where marks are most easily lost; practise hitting the required length first, then the content.",
          "**Test calendar**: 2026 has 6 PBT sittings, 6 IBT sittings and 3 말하기 (speaking) sittings; pick one and count backwards to plan your study."
        ]
      }
    ],
    "faq": [
      {
        "q": "Can I not get a study visa without TOPIK level 4?",
        "a": "You can. The proof-of-funds exemption is only **a proposed option** for people with TOPIK 4급; everyone else still submits financial documents as now."
      },
      {
        "q": "Can TOPIK level 3 get a university scholarship?",
        "a": "Yes, but the discount is usually smaller than at level 4 and depends on the school. Many schools set scholarships by level table, so one level can mean tens of percent of tuition."
      },
      {
        "q": "How is IBT different from PBT?",
        "a": "PBT is paper-based at a test centre, IBT is computer-based. The content and score scale are the same; IBT has more sittings but a different fee and fewer test centres."
      }
    ]
  },
  "k-pop-va-ai-bai-hat-dung-nhat": {
    "title": "An AI-made song tops Inkigayo: what K-pop is arguing about",
    "description": "An AI track took first place on SBS's Inkigayo chart. The show responded, artists spoke out, and the fight is over copyright, training data and chart rules.",
    "sections": [
      {
        "paragraphs": [
          "In early December 2026, a track made with **generative AI** took **first place** on the chart of **Inkigayo**, SBS's music show. The song is **The Adult I Dreamed Of**, under the artist name **MEOMURU**.",
          "Inkigayo's production team then issued a statement: the chart counts only songs **officially released on domestic streaming platforms**, and they **are not in a position to exclude a specific song**."
        ]
      },
      {
        "heading": "Why did fans react so strongly?",
        "paragraphs": [
          "The reason is not hatred of AI but **inconsistent standards**. Viewers pointed out that **film OSTs** have been excluded from the chart race before, while an AI song was not. To fans, that means the rules are being applied case by case."
        ]
      },
      {
        "heading": "What do real artists say?",
        "paragraphs": [
          "**Kim Jae-jung**, a former member of TVXQ!, reacted sharply on social media: he said he felt **for the people who really sweat and work on stage**, and asked whether Korea needs to hand a Nobel Prize to a machine.",
          "It is not the first time Korean artists have spoken out about AI. But it is the first time an AI song has topped a chart **run by a broadcaster** — the level that year-end awards and advertising contracts depend on."
        ]
      },
      {
        "heading": "The three real arguments underneath",
        "paragraphs": [
          "Setting emotion aside, there are three technical questions Korea has no answer to:"
        ],
        "items": [
          "**Training data**: whose voices and recordings the AI learned from, and whether permission was given.",
          "**Copyright**: who the author of an AI-made song is, and who collects the royalties.",
          "**Chart standards**: if the only criterion is official release, an AI song is no different from a human one, and every chart will have to redefine itself."
        ]
      },
      {
        "heading": "How should Korean learners read this story?",
        "paragraphs": [
          "This is good Korean reading practice because the vocabulary repeats and sits in the intermediate-to-advanced band that shows up in TOPIK II:"
        ],
        "table": {
          "head": [
            "Korean",
            "Meaning",
            "Commonly seen in"
          ],
          "rows": [
            [
              "**인공지능**",
              "artificial intelligence (AI)",
              "social-affairs reading"
            ],
            [
              "**작곡**",
              "composing music",
              "culture, entertainment"
            ],
            [
              "**표절**",
              "plagiarism",
              "debate, law"
            ],
            [
              "**논란**",
              "controversy",
              "news reports"
            ],
            [
              "**저작권**",
              "copyright",
              "economy, law"
            ]
          ]
        }
      }
    ],
    "faq": [
      {
        "q": "Was the AI song disqualified?",
        "a": "No. Inkigayo kept the result and explained that the chart is based on official releases on domestic platforms, and that the production team does not exclude individual songs."
      },
      {
        "q": "Is AI music generation against copyright law in Korea?",
        "a": "There is no settled answer. The open question is whether **training data** may be used at all, and who holds rights to an AI-generated recording."
      },
      {
        "q": "Is learning Korean through entertainment news effective?",
        "a": "Yes, if you pick pieces with repeated vocabulary. Entertainment news uses short sentences and plenty of emotion and Sino-Korean words, which is close to TOPIK II reading."
      }
    ]
  },
  "song-o-han-quoc-quan-su-dan-so-ung-xu": {
    "title": "Korea: military service, an ageing population and etiquette",
    "description": "Korea is tightening military service as its population shrinks, ageing fast, and visitors keep tripping over etiquette rules. Three stories, one root cause.",
    "sections": [
      {
        "paragraphs": [
          "Three stories that looked unrelated in November 2026 all point to the same place: **Korea is short of people**. Short of people, so military service standards tighten; short of people, so the population ages fast; short of people, so public etiquette becomes a point of friction with visitors."
        ]
      },
      {
        "heading": "Military service: who serves, and why is it tightening?",
        "paragraphs": [
          "Male Korean citizens aged **18 to 35** must complete military service; the length depends on the branch, commonly **around 18 months in the army**, longer in the navy and air force. Foreign nationals and international students are not covered.",
          "What is changing is the **health standard**. Because the birth rate has fallen, fewer men reach conscription age each year, so the government has **lowered the fitness bar** and **narrowed the grounds for exemption** to keep numbers up. The result is that people with clear health problems can still be called up, and that is a major point of public controversy."
        ]
      },
      {
        "heading": "An ageing population: the same root as military service",
        "paragraphs": [
          "Korea's birth rate is among the lowest in the world. The consequences reach beyond the military into everything to do with labour: schools close, hospitals and care homes are short of staff, and foreign workers become a labour source Korea cannot ignore.",
          "That is why visa policies for students and skilled workers were loosened in 2026: not because Korea became more easygoing, but because it **needs people to stay and work**."
        ]
      },
      {
        "heading": "Travelling in Korea: the rules people trip over",
        "paragraphs": [
          "In mid-November, a group of foreign visitors was processed after **taking photos inside a public bathhouse** in Busan. Police checked passports and devices and found the photos inside the bathing area. The case stirred debate because the visitors said they did not know the rule, while the Korean side treats it as a serious privacy matter.",
          "These are the most practical rules; read them once and you avoid almost all the trouble:"
        ],
        "items": [
          "**A 목욕탕 (public bath) is not a 찜질방 (jjimjilbang)**: the bathing area is where you wear **nothing** and **phones and cameras are absolutely not allowed**; the jjimjilbang is the uniformed area where phones are fine.",
          "**Do not photograph strangers** in any bathing area, changing room or toilet. In Korea this can be a criminal matter, not just a telling-off.",
          "**Do not tip** in restaurants, taxis or hotels; leaving extra money can be read as forgetting it.",
          "**Keep quiet on the subway**: use earphones for music, no speakerphone, no loud talking.",
          "**Sort your rubbish** into the right bags on the right days; many districts fine heavily for getting it wrong.",
          "**Tattoos may get you refused** at some bathhouses, pools and gyms — not national law, but that venue's own rule."
        ]
      },
      {
        "heading": "What should Vietnamese residents in Korea remember?",
        "paragraphs": [
          "For students and workers, three documents decide most of daily life: the **resident card (ARC)**, the **employment contract or admission letter**, and the **Korean proficiency certificate**. Without the third, everything else gets harder: no long-term visa change, no scholarship, not enough points for the skilled-worker route.",
          "And the “etiquette” above is not a small thing: it is the most common reason a trip or a semester turns unpleasant, when a few minutes of reading beforehand could have avoided it."
        ]
      }
    ],
    "faq": [
      {
        "q": "Do Vietnamese students have to do Korean military service?",
        "a": "No. Korean military service applies only to **Korean citizens**, including some dual nationals. Foreign international students are not covered."
      },
      {
        "q": "Can you take a phone into a jjimjilbang?",
        "a": "Yes, in the **jjimjilbang** area (uniforms, shared lounge). But not in the **bathing area** inside it: no phone, no camera, no clothes."
      },
      {
        "q": "Why is Korea tightening military service?",
        "a": "Because the number of men reaching conscription age falls with the birth rate. The government lowered fitness standards and narrowed exemptions to keep numbers up, which is fuelling debate about fairness."
      }
    ]
  },
  "du-hoc-han-quoc-can-gi": {
    "title": "What do you need to study in Korea? Grades, Korean and money",
    "description": "Studying in Korea needs a high school diploma, enough Korean or English for your school, and 16 to 20 million won in the bank. What to prepare first.",
    "sections": [
      {
        "heading": "What do you need to apply to study in Korea?",
        "paragraphs": [
          "Three things decide whether your application can be filed: a high school diploma, Korean or English ability at your school's threshold, and **proof of funds** of 16 to 20 million won for a degree. Miss one and the file stops at the school's admission office, not at the embassy.",
          "The details are set by each school and each embassy, so the same file can pass at one university and draw extra document requests at another. Read the school's admission notice first, then compare it with the embassy checklist where you apply."
        ]
      },
      {
        "heading": "What grades and qualifications do you need?",
        "paragraphs": [
          "The minimum for a Korean university is a high school diploma; language schools ask for the same. There is no national entrance exam, but schools read your transcript, and the top group usually wants above-average grades.",
          "For a master's you need a bachelor's degree, a transcript, recommendation letters and a study plan. Narrow fields such as medicine, pharmacy and architecture add subject requirements and a portfolio, so check before you apply.",
          "Grades also drive entrance scholarships. Many private universities discount first-term tuition for strong students and keep the discount in later terms if your GPA stays above the school's line."
        ]
      },
      {
        "heading": "Which TOPIK level do you need?",
        "paragraphs": [
          "The Korean Ministry of Education recommends **TOPIK 3** for four-year universities and graduate school and TOPIK 2 for junior colleges. But many embassy checklists ask for TOPIK 4 for degree study, so the real threshold is the one at the office where you file.",
          "Without TOPIK you can still go, by two routes: a year of language study at the school first, or an English-taught program with IELTS 5.5 or TOEFL iBT 71."
        ],
        "table": {
          "head": [
            "Program",
            "Language level usually required"
          ],
          "rows": [
            [
              "Junior college (D-2-1)",
              "TOPIK 2, some embassies ask for TOPIK 3"
            ],
            [
              "Four-year university (D-2-2)",
              "TOPIK 3 as recommended, TOPIK 4 at many embassies"
            ],
            [
              "Master's, PhD (D-2-3, D-2-4)",
              "TOPIK 3 to 4, or an English test for international programs"
            ],
            [
              "English-taught program",
              "IELTS 5.5, TOEFL iBT 71, TEPS 600"
            ]
          ]
        }
      },
      {
        "heading": "How much money do you need?",
        "paragraphs": [
          "The visa review threshold is **20 million won** if the school is in Seoul, Incheon or Gyeonggi and **16 million won** elsewhere, for a degree. Korean language study is lower: 10 million and 8 million won.",
          "This is a review threshold, not tuition. Average tuition at a four-year university is 7.27 million won a year; private schools average about 8.23 million and public ones 4.25 million."
        ],
        "table": {
          "head": [
            "Item",
            "Seoul, Incheon, Gyeonggi",
            "Other regions"
          ],
          "rows": [
            [
              "D-2 visa, degree",
              "20 million won",
              "16 million won"
            ],
            [
              "D-4-1 visa, language study",
              "10 million won",
              "8 million won"
            ],
            [
              "One year of tuition, four-year university",
              "about 8.27 million won",
              "about 6.62 million won"
            ]
          ]
        }
      },
      {
        "heading": "What is in the basic document set?",
        "paragraphs": [
          "A D-2 file, per the Study in Korea page, contains:"
        ],
        "items": [
          "Passport and one 3.5 by 4.5 cm photo taken in the last six months",
          "Standard admission letter signed by the president or dean, plus the school's business registration certificate",
          "Highest diploma and transcript, apostilled or consular-verified",
          "Proof of funds: a savings account or a bank balance certificate",
          "A tuberculosis test result, required from nationals of 35 countries including Vietnam",
          "A family relationship certificate if you use a parent's account"
        ]
      },
      {
        "heading": "In what order should you prepare?",
        "paragraphs": [
          "Pick the school and major first, because tuition, language threshold and deadlines differ. Then take TOPIK or IELTS, and only then open the savings account at the right moment.",
          "**Open the account one to two months before you file** and leave the balance untouched until the visa is issued. Files are refused because the account was opened a week before submission, or the money was withdrawn right after printing the certificate.",
          "For a March intake, school deadlines usually fall between September and November of the previous year. For a September intake, filing runs from March to May, so the two timelines sit about half a year apart."
        ]
      }
    ],
    "faq": [
      {
        "q": "Can you study in Korea without TOPIK?",
        "a": "Yes, usually through language study. You take a D-4-1 visa at a language school, study for about a year, pass TOPIK 3 and switch to D-2. Some schools admit conditionally at TOPIK 2 with 300 hours of extra language study in the first year. English-taught programs accept IELTS 5.5 or TOEFL iBT 71."
      },
      {
        "q": "How much money must be in the account?",
        "a": "A degree needs 20 million won if the school is in Seoul, Incheon or Gyeonggi, and 16 million won elsewhere. Language study needs 10 million or 8 million won. Some embassies state the figures in dollars, around 20,000 and 18,000 USD. Keep the balance until the visa is issued rather than withdrawing after printing the certificate."
      },
      {
        "q": "Is there an entrance exam?",
        "a": "There is no common exam as in Vietnam. Schools review the transcript, language certificate, references and an essay depending on the major. Art and architecture programs may ask for a portfolio or interview. The minimum stays a high school diploma plus the funds threshold for the region."
      }
    ]
  },
  "visa-d2-1-du-hoc-dai-hoc": {
    "title": "D-2-1 visa in Korea: requirements, documents and stay period",
    "description": "D-2-1 is the two to three year junior college visa, not the four-year university visa. Requirements, documents, stay period and how to extend it.",
    "sections": [
      {
        "heading": "Is D-2-1 the university visa?",
        "paragraphs": [
          "No. On the Korean government's Study in Korea page, **D-2-1 is the junior college visa** (associate degree, two to three years), while a four-year university uses D-2-2. Many Vietnamese blogs call D-2-1 the university visa, and that is how files end up declaring the wrong code.",
          "The code is not paperwork. It sets the stay period you are granted, your part-time hours and whether you can later move to a job-seeking visa."
        ]
      },
      {
        "heading": "The D-2 codes and which one you need",
        "paragraphs": [
          "D-2 is the study visa group, split by degree level. Choose the right code when you request the admission letter, because changing it after the sticker is in your passport means starting over."
        ],
        "table": {
          "head": [
            "Code",
            "Level"
          ],
          "rows": [
            [
              "D-2-1",
              "Junior college, two to three years"
            ],
            [
              "D-2-2",
              "Four-year university"
            ],
            [
              "D-2-3",
              "Master's"
            ],
            [
              "D-2-4",
              "Doctorate"
            ],
            [
              "D-2-5",
              "Research, post-doctoral"
            ],
            [
              "D-2-6",
              "Exchange student"
            ],
            [
              "D-2-7",
              "Work-study linked degree"
            ]
          ]
        }
      },
      {
        "heading": "Requirements for a D-2-1 visa",
        "paragraphs": [
          "You need a high school diploma, an admission letter from the college, **TOPIK 2 or 3** depending on the school, and proof of funds of 20 million won in the capital region or 16 million won elsewhere.",
          "Vietnamese nationals also file a **tuberculosis test result** from a hospital the embassy designates. Practical majors such as nursing, culinary arts or technician training may ask for a vocational certificate or an interview.",
          "Junior colleges often admit at TOPIK 2 and run their own language classes for students below that. In exchange the major choice is narrower than at a university, the general education component is smaller, and transfer options are fewer, so ask the department what graduates do before you commit."
        ]
      },
      {
        "heading": "What documents are in a D-2-1 file?",
        "paragraphs": [
          "The list below follows the common embassy form and the Study in Korea page. Each school may ask for more, so check the admission notice."
        ],
        "items": [
          "Passport and a 3.5 by 4.5 cm photo taken within six months",
          "Standard admission letter and the school's business registration certificate",
          "High school diploma and transcript, apostilled or consular-verified",
          "Proof of funds: a savings account or bank balance certificate",
          "A family relationship certificate if the account is in a parent's name",
          "A tuberculosis test result for Vietnamese nationals",
          "The visa application form and the fee, about 60 USD for a single-entry visa"
        ]
      },
      {
        "heading": "Stay period and how to extend it",
        "paragraphs": [
          "A D-2 visa is issued for up to **two years at a time**. For a junior college, total stay is capped at three years after admission, or four years for a three-year program.",
          "Extensions are filed from **four months before the expiry date up to the expiry date itself**, at the immigration office covering your address. Filing late draws a fine.",
          "The extension file usually holds the application form, passport, residence card, enrolment certificate, last term's transcript, tuition receipt and proof of funds."
        ]
      },
      {
        "heading": "Can you move up to a university afterwards?",
        "paragraphs": [
          "Yes. You can transfer into the third year of a partner university or apply again, usually with TOPIK 4 and a grade average above the receiving school's line.",
          "But if a four-year degree is the goal, applying for D-2-2 from the start is cheaper and faster: one visa application, one enrolment, and no transfer term lost.",
          "The transfer itself often takes a semester because credits are re-assessed. After two years of college you can usually enter year three in the same field, while a different major means starting close to the beginning and paying for the extra terms yourself."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do D-2-1 and D-2-2 differ?",
        "a": "D-2-1 covers two to three year junior college programs, usually vocational colleges or community colleges. D-2-2 covers four-year universities. The difference is the degree level on the admission letter, not the school's name. Both are issued for up to two years at a time."
      },
      {
        "q": "Can junior college students work part-time?",
        "a": "Yes, once immigration approves. First and second year students with TOPIK 3 may work 25 hours a week in term, with no cap on weekends and vacations. Without the TOPIK level the limit is 10 hours a week. Working without permission can bring a fine and deportation."
      },
      {
        "q": "What do you need for an extension?",
        "a": "File from four months before expiry with your passport, residence card, enrolment certificate, transcript and tuition receipt. A C average or better usually means quick processing. An academic warning or unpaid tuition can shorten the extension granted, so clear those first."
      }
    ]
  },
  "visa-d4-1-hoc-tieng-han": {
    "title": "D-4-1 visa: studying Korean at a language school in Korea",
    "description": "The D-4-1 visa for Korean language study: requirements, tuition for one 10-week term, six-month stay blocks and the route from D-4 to D-2 later.",
    "sections": [
      {
        "heading": "What is the D-4-1 visa?",
        "paragraphs": [
          "**D-4-1 is the Korean language study visa** at a university language centre, not a degree visa. It lets you stay in six-month blocks for up to two years, and it is the usual route for people who do not yet have TOPIK 3.",
          "Entry to a language school is far lighter than to a degree: a high school diploma, no TOPIK, no entrance exam. You take a placement test after arrival, and the result decides whether you start at level 1 or skip ahead."
        ]
      },
      {
        "heading": "Documents and the money requirement",
        "paragraphs": [
          "The file holds the application form, passport, photo, apostilled diploma, family documents and proof of funds. The threshold for language study is **10 million won** in the capital region and **8 million won** elsewhere.",
          "Using a parent's account is common, and then you add a family relationship certificate. Vietnamese nationals still need the tuberculosis test, and diplomas must be apostilled or consular-verified.",
          "Pick the language school with the university you plan to attend in mind. Studying at that same school gets you used to the campus, a letter of reference and sometimes a waived application fee when you move up."
        ]
      },
      {
        "heading": "What does one 10-week term cost?",
        "paragraphs": [
          "A standard term is 10 weeks, about 200 hours, four hours a day from Monday to Friday. At the large Seoul schools tuition runs from 1.78 to 1.96 million won a term, before the application fee.",
          "The table shows spring 2027 list prices. Regional schools such as Pusan National and Hannam are 300,000 to 500,000 won cheaper a term, and Hannam charges 6.9 million won for a full year including tuition, insurance and dormitory."
        ],
        "table": {
          "head": [
            "School",
            "Tuition per term",
            "First term total"
          ],
          "rows": [
            [
              "Yonsei Korean Language Institute",
              "1,960,000 won",
              "2,090,000 won"
            ],
            [
              "Seoul National, morning class",
              "1,800,000 won",
              "1,900,000 won"
            ],
            [
              "Korea University",
              "1,800,000 won",
              "1,920,000 won"
            ],
            [
              "Ewha Language Center",
              "1,850,000 won",
              "1,970,000 won"
            ],
            [
              "Sungkyunkwan",
              "1,780,000 won",
              "1,860,000 won"
            ],
            [
              "Pusan National, Busan",
              "1,500,000 won",
              "1,500,000 won"
            ],
            [
              "Hannam, Daejeon",
              "1,400,000 won",
              "1,470,000 won"
            ]
          ]
        }
      },
      {
        "heading": "Why only six months at a time?",
        "paragraphs": [
          "D-4-1 is granted **six months at a time**, not for the whole year, and each extension adds up to six months. Total language study stay is capped at two years.",
          "Extensions depend on **attendance**. Seventy percent is the minimum for an extension; below that you get one extension with a written explanation, and a second shortfall is refused. Schools often require 80 percent to move up a level."
        ]
      },
      {
        "heading": "How do you move from D-4-1 to D-2?",
        "paragraphs": [
          "The Korean Ministry of Education guidance lists three routes:"
        ],
        "items": [
          "Take TOPIK 3 for a four-year university or TOPIK 2 for a junior college, then apply",
          "Complete one year at the same university's language centre and pass its assessment, with no TOPIK needed",
          "Be admitted conditionally at TOPIK 2 with a commitment to 300 hours of extra language study in the first year",
          "File the status change at the immigration office in Korea, not a new visa from home"
        ]
      },
      {
        "heading": "Can language students work part-time?",
        "paragraphs": [
          "Yes, but later than degree students: you must **wait six months** from arrival before applying, and you need an average attendance of 90 percent or more.",
          "With TOPIK 2 you get 20 hours a week, without it 10 hours. Unlike D-2, D-4 has no weekend or vacation exemption, so the plan of earning through the summer to pay next term does not work.",
          "Budget for the year as well: tuition plus living costs in Seoul run well above the regions, and housing is most of the gap. A lease deposit usually equals several months of rent, so do not put all your money into tuition."
        ]
      }
    ],
    "faq": [
      {
        "q": "How long does Korean language study take?",
        "a": "A full course is usually one year, four terms of 10 weeks. The D-4-1 visa allows up to two years, enough to reach TOPIK 4 at a steady pace. In practice many students stop after 6 to 12 months and move to D-2 once they hold TOPIK 3."
      },
      {
        "q": "Do you need a university degree to study Korean?",
        "a": "No. Language schools ask only for a high school diploma or equivalent. You still submit a transcript and an apostilled diploma, and if you already hold a degree, submitting it makes the visa file stronger because it shows a longer record of study."
      },
      {
        "q": "What happens if you fail TOPIK 3?",
        "a": "You do not lose the visa at once. You can keep extending D-4-1 while attendance is acceptable and you are within the two-year cap. Once that cap ends without university admission you must leave or move to a vocational program, so book the test from your third term."
      }
    ]
  },
  "visa-d2-3-thac-si-nghien-cuu": {
    "title": "D-2-3 visa for a master's degree in Korea: documents and extensions",
    "description": "The D-2-3 visa covers master's study in Korea: documents, proof of funds, two-year stay blocks and how to extend while you are writing the thesis.",
    "sections": [
      {
        "heading": "Who is the D-2-3 visa for?",
        "paragraphs": [
          "**D-2-3 is the master's visa** at Korean universities and professional graduate schools. Research students and post-doctoral trainees use D-2-5, not this code. This article runs from documents to extensions under the rules now in force.",
          "The academic minimum is a four-year bachelor's degree. Some professional programs such as an MBA or law ask for work experience or a certificate, and the school decides, not the immigration office.",
          "Unlike undergraduate admission, a master's file is research-heavy: the supervisor reads your study plan before the school issues an admission letter. Contacting a professor 6 to 12 months before the deadline is the usual way to secure a place, and the reply often decides whether applying is worth the fee."
        ]
      },
      {
        "heading": "How do D-2-3, D-2-4 and D-2-5 differ?",
        "paragraphs": [
          "The three codes are often mixed up. Choosing the wrong one raises questions at your next extension, because the stay cap and the supporting documents differ."
        ],
        "table": {
          "head": [
            "Code",
            "Level",
            "Typical duration"
          ],
          "rows": [
            [
              "D-2-3",
              "Master's",
              "2 years"
            ],
            [
              "D-2-4",
              "Doctorate",
              "3 to 5 years"
            ],
            [
              "D-2-5",
              "Research, post-doctoral",
              "1 to 2 years"
            ]
          ]
        }
      },
      {
        "heading": "What documents go into a D-2-3 file?",
        "paragraphs": [
          "The list follows the form used by a national university and the embassy; each school may ask for more."
        ],
        "items": [
          "Passport valid for at least six months and a 3.5 by 4.5 cm photo",
          "Standard admission letter stating the master's level, major and program length",
          "Bachelor's diploma and transcript, apostilled or consular-verified",
          "Proof of funds or a scholarship confirmation letter",
          "Study plan and references, as required by each school",
          "A tuberculosis test result for Vietnamese nationals"
        ]
      },
      {
        "heading": "Proof of funds for a master's",
        "paragraphs": [
          "The threshold is still **20 million won** in the capital region and **16 million won** elsewhere, the same as undergraduate study. The difference is that a scholarship letter, a research stipend or a teaching assistant contract can replace the savings account.",
          "Full government scholarship holders usually submit only the scholarship confirmation. For a research assistant, the lab's stipend letter is the strongest document, because it shows regular monthly income."
        ]
      },
      {
        "heading": "Stay period and extensions",
        "paragraphs": [
          "Each grant is up to **two years**, and total stay for a master's is capped at five years after admission, or six years for a three-year program.",
          "Extensions are filed from four months before expiry. The file holds the application form, passport, residence card, enrolment certificate, last term's transcript, proof of funds and proof of address.",
          "If you are writing the thesis after coursework ends, you can still extend as a student who has completed the program, with the department's confirmation. Do not wait for the expiry date, because late filing draws a fine.",
          "If you change major or transfer mid-program, the extension is reviewed again. File early and get confirmation from both the old and the new department, because immigration reads a mid-program transfer as a sign the study plan changed."
        ]
      },
      {
        "heading": "Part-time work and staying on after graduation",
        "paragraphs": [
          "A master's student with **TOPIK 4** may work 30 hours a week in term and without a cap during vacations; below TOPIK 4 the limit is 15 hours. That is higher than for undergraduates because class hours are fewer and the work is expected to fit around lab schedules, not replace them.",
          "After graduation you can switch to **D-10** to look for work, for the period that status allows. Filing within one year of graduation usually exempts you from the points assessment."
        ]
      }
    ],
    "faq": [
      {
        "q": "Do you need TOPIK 4 to be admitted to a master's?",
        "a": "Not at every school. Korean-taught programs usually ask for TOPIK 3 or 4, while international programs taught in English accept IELTS 5.5 or TOEFL iBT 71. You can also be admitted conditionally without the language level, with a commitment to study Korean in the first year."
      },
      {
        "q": "Can master's students bring a spouse?",
        "a": "Yes, but the spouse comes on an F-3 visa, and you must show funds for both people. The F-3 stay follows your D-2-3 period, so when your visa is shortened the spouse's stay is shortened with it. The file needs a marriage certificate and documents proving the relationship."
      },
      {
        "q": "How do you extend while writing the thesis?",
        "a": "You apply as a student who has completed coursework, with confirmation from the department or supervisor. File from four months before expiry with your passport, residence card, transcript and proof of address. Late filing draws a fine, and processing takes weeks, so do not wait until the last days."
      }
    ]
  },
  "chung-minh-tai-chinh-du-hoc-han": {
    "title": "Proof of funds for studying in Korea: how much and which document",
    "description": "Korean student visas need 20 million won in the capital region and 16 million elsewhere. How to use a savings account, a sponsor and avoid refusals.",
    "sections": [
      {
        "heading": "How much proof of funds does a Korean student visa need?",
        "paragraphs": [
          "The threshold is **20 million won** for a degree in Seoul, Incheon or Gyeonggi and **16 million won** outside the capital region. Korean language study needs 10 million and 8 million won. This is a review threshold, not tuition, and it must stay in the account until the visa is issued.",
          "Some embassies state the figures in dollars, around 20,000 and 18,000 USD. The number can be higher if your file is weak or the school is new, so ask the admissions office before opening the account."
        ],
        "table": {
          "head": [
            "Application type",
            "Capital region",
            "Other regions"
          ],
          "rows": [
            [
              "D-2 visa, degree",
              "20 million won",
              "16 million won"
            ],
            [
              "D-4-1 visa, language study",
              "10 million won",
              "8 million won"
            ],
            [
              "Full scholarship",
              "scholarship letter",
              "scholarship letter"
            ]
          ]
        }
      },
      {
        "heading": "Savings account or balance certificate?",
        "paragraphs": [
          "Both are bank-issued documents; the difference is that a savings account shows how long the money has been there. Embassies usually want a certificate issued within the **last 30 days**.",
          "Some offices accept a certificate valid for up to six months. If the school or embassy asks for a shorter window, follow the office taking your file rather than the bank.",
          "A balance certificate only states what you hold on one date. If processing drags, the embassy may ask for a fresh one, so do not file days before your flight and do not move the money into a term deposit you cannot show."
        ]
      },
      {
        "heading": "Who can sponsor you?",
        "paragraphs": [
          "Parents are the most common sponsors, and then a **family relationship certificate** is mandatory. The sponsor also needs employment verification, a tax payment record or payslips to show where the money came from.",
          "A spouse can sponsor only if working legally in Korea. Siblings and distant relatives are usually refused, because the file has to show a duty of support."
        ]
      },
      {
        "heading": "Mistakes that trigger extra checks",
        "paragraphs": [
          "Most refused files are not short of money but inconsistent, and the mismatch is usually visible on the first page:"
        ],
        "items": [
          "Opening the account a week before filing, which looks like borrowed money",
          "Withdrawing after printing the certificate, so the balance no longer matches",
          "A name on the account that differs from the passport, with no name-change record",
          "Using a parent's account without a family relationship certificate",
          "Submitting a certificate older than 30 days",
          "No explanation for a balance that jumped suddenly"
        ]
      },
      {
        "heading": "How do you prove funds once in Korea?",
        "paragraphs": [
          "For an extension or a change from D-4 to D-2, you must submit a **balance certificate from a Korean bank in your own name**; a parent's account in Vietnam does not work at this step.",
          "So open an account as soon as you have your residence card and keep enough for next term's tuition plus one month of living costs. Wiring money days before filing leaves a transaction history that is hard to explain."
        ]
      },
      {
        "heading": "What if you do not have enough?",
        "paragraphs": [
          "Three legitimate routes: a school scholarship, a university outside the capital with the 16 million won threshold, or language study first with the 8 million won threshold.",
          "**Do not borrow money to salt the account and withdraw it straight away.** Immigration can ask you to explain the source, and a flagged file is much harder to file again.",
          "A fourth route is a lab stipend for graduate study, which counts as income rather than savings. A monthly stipend letter carries weight similar to part of a savings balance, and many schools state the amount in the admission letter."
        ]
      }
    ],
    "faq": [
      {
        "q": "Must the money be in a Korean bank before applying?",
        "a": "No. At the visa stage a balance certificate from a Vietnamese bank is enough, as long as it is in your name or a parent's with a family relationship certificate. Only extensions and status changes inside Korea require a Korean account in your own name."
      },
      {
        "q": "Is the 20 million won frozen?",
        "a": "It is not frozen, but it must be maintained until the visa is issued. Many embassies re-check the balance or ask for a fresh certificate if processing takes time. Withdrawing right after filing is a common reason for refusal, and the refusal stays on the record for later applications, including a switch to another school."
      },
      {
        "q": "Can a scholarship replace proof of funds?",
        "a": "Yes, if the scholarship letter states the amount and the period covered. A full scholarship is usually accepted in place of a savings account. A partial scholarship still leaves you to cover the gap with a balance certificate showing the remaining amount for one year."
      }
    ]
  },
  "the-cu-tru-arc-han-quoc": {
    "title": "Korea's ARC residence card: where to apply, documents and reissue",
    "description": "The ARC must be applied for within 90 days of arrival in Korea, with a 30,000 won cash fee. Documents to bring and how to replace a lost card.",
    "sections": [
      {
        "heading": "What is the ARC?",
        "paragraphs": [
          "The **Alien Registration Card (ARC)** is the mandatory ID for anyone staying in Korea more than 90 days. You register within **90 days of arrival** at the immigration office covering your address, and the card arrives some weeks later.",
          "The card carries its own residence number and stands in for your passport in many transactions. Without it you cannot easily open a bank account, sign a phone contract or register for insurance, and some landlords will not sign a lease without a Korean ID number."
        ]
      },
      {
        "heading": "Where and when do you apply?",
        "paragraphs": [
          "The office follows your address, not your school. Book on HiKorea first, because many offices do not take walk-ins at peak hours and the nearest slot can be weeks away in March.",
          "Many universities run group registration for new students in the first two weeks of term. That is faster and produces fewer document errors, so ask the international office on arrival.",
          "If you cannot get a slot before the 90-day mark, still go and explain. Offices often accept a late file with a written reason, but waiting too long draws a fine that grows with the delay."
        ]
      },
      {
        "heading": "What documents and fees are needed?",
        "paragraphs": [
          "A typical university list runs:"
        ],
        "items": [
          "Integrated application form",
          "Original passport",
          "One 3.5 by 4.5 cm colour photo on a white background",
          "Enrolment certificate issued after your arrival date",
          "Proof of address: a lease or a dormitory confirmation",
          "Tuition receipt and admission certificate",
          "A 30,000 won fee, cash only"
        ]
      },
      {
        "heading": "How do you replace a lost card?",
        "paragraphs": [
          "Apply for a reissue within **14 days** of losing it, at the immigration office where you registered. The file holds the application form, passport, a new photo and a written explanation.",
          "The fee is also 30,000 won, paid in cash like the first card. If the card is damaged or has no space left, you hand in the old one; if it is lost, you do not. While you wait, the appointment slip is temporary proof of legal stay. If the card is damaged, bring the pieces as evidence, and photograph the card before you go so you still have the residence number."
        ]
      },
      {
        "heading": "What is the card used for?",
        "paragraphs": [
          "The card is the main document when you need to prove identity and status, and most offices ask for it by default:"
        ],
        "items": [
          "Opening a bank account and sending international transfers",
          "Phone and internet contracts",
          "National health insurance registration",
          "Library borrowing, student ID, TOPIK registration",
          "Showing at visa extensions or status changes"
        ]
      },
      {
        "heading": "Three common mistakes",
        "paragraphs": [
          "Failing to register within 90 days is a violation and draws a fine. Moving house without reporting the new address within **15 days** also draws a fine, even if you already hold the card.",
          "The third is keeping the card when you leave. At the end of your program you must return it to the immigration office or at the airport, or your next visa application will be questioned.",
          "A new passport is another trigger: bring the card in within 15 days to update the record, so the details match when you use a bank or leave the country. Keep a photo of the card and the registration number, because both are asked for on almost every form."
        ]
      }
    ],
    "faq": [
      {
        "q": "How long does the ARC take?",
        "a": "Usually two to three weeks from filing, though March and September intakes can take longer. You get a text or check HiKorea for the collection date, and collection is usually at the same office. The appointment slip in the meantime proves legal stay."
      },
      {
        "q": "Must a lost card be reported to the police?",
        "a": "Not mandatory, but do report it if you suspect theft, because the report explains the loss when you apply for a reissue. What is mandatory is the reissue application at immigration within 14 days, with your passport, a photo and the 30,000 won fee."
      },
      {
        "q": "Can the ARC replace your passport?",
        "a": "Inside Korea it covers most transactions, such as banking, phone contracts and insurance. You still carry your passport when leaving the country. Foreign residents must also carry the card when identity checks are requested, and a photo on your phone is not accepted as a substitute."
      }
    ]
  },
  "chon-truong-dai-hoc-han-quoc": {
    "title": "Choosing a Korean university: rankings, strong departments and tuition",
    "description": "Choosing a Korean university should start with the department, then tuition and location. Compare QS 2027, public and private fees, Seoul and the regions.",
    "sections": [
      {
        "heading": "Where should you start?",
        "paragraphs": [
          "Start from the **department**, not the ranking. A school ranked 500th that is strong in your field, with a lab and industry links, usually beats a school ranked 50th where your field is a side department.",
          "After the department, weigh **tuition and scholarships**, then location, and only then the overall rank. Rankings change every year; the department and the cost stay with you for four years, and a wrong department is much harder to undo than a lower rank, especially once credits and a visa file are built on it.",
          "A quick filter: write down three fields you actually want, then find five schools strong in each. That list of 15 is enough to compare fees and locations, instead of reading the whole table."
        ]
      },
      {
        "heading": "What do the rankings say about Korean schools?",
        "paragraphs": [
          "In the QS 2027 table Korea has 43 universities listed and 21 of them moved up. The top group is familiar:"
        ],
        "table": {
          "head": [
            "University",
            "QS 2027 rank",
            "Note"
          ],
          "rows": [
            [
              "Seoul National (SNU)",
              "38",
              "Highest in Korea, unchanged from 2026"
            ],
            [
              "Yonsei",
              "42",
              "Up 8 places, a record high"
            ],
            [
              "Korea University",
              "52",
              "Up 9 places"
            ],
            [
              "KAIST",
              "65",
              "Back in the table after one cycle out"
            ],
            [
              "POSTECH",
              "106",
              "Down 4 places"
            ],
            [
              "Sungkyunkwan",
              "108",
              "Up 18 places"
            ]
          ]
        }
      },
      {
        "heading": "A strong department beats an overall rank",
        "paragraphs": [
          "The 2026 JoongAng subject rankings put POSTECH at the top grade in all six engineering and natural science fields, while SNU led the three humanities and social science fields.",
          "Korea University and Sungkyunkwan reached the top grade in seven disciplines, Yonsei and Hanyang in five. If you are studying electronic engineering, that list is more useful than the school's overall position.",
          "A concrete example: for electronics, compare POSTECH, KAIST and Sungkyunkwan on the engineering indicators, instead of comparing all three with SNU on the overall table, which measures mostly reputation. The same school can be very strong in one field and only decent in another, and the subject table shows that difference in one line."
        ]
      },
      {
        "heading": "How different are public and private tuition?",
        "paragraphs": [
          "Average tuition at a four-year university is **7.27 million won** a year. Private schools average 8.23 million and public ones 4.25 million, nearly double the gap.",
          "Capital region schools are dearer, about 8.27 million against 6.62 million elsewhere. Medicine is the most expensive field at 10.33 million; humanities and social sciences are the cheapest at 6.43 million."
        ],
        "table": {
          "head": [
            "Type",
            "Yearly tuition"
          ],
          "rows": [
            [
              "All four-year universities",
              "7,270,000 won"
            ],
            [
              "Private",
              "8,231,500 won"
            ],
            [
              "Public",
              "4,250,000 won"
            ],
            [
              "Capital region",
              "about 8,270,000 won"
            ],
            [
              "Other regions",
              "about 6,620,000 won"
            ]
          ]
        }
      },
      {
        "heading": "Seoul or a regional city?",
        "paragraphs": [
          "Seoul has more schools, more part-time jobs and denser industry links, but living costs and the funds threshold are higher: **20 million won** against 16 million.",
          "Regional schools in Busan, Daejeon or Daegu charge less for tuition and housing, and language classes are less crowded. In exchange, internships at large firms are scarcer, part-time work pays less, and you have to budget for trips to Seoul for interviews and visa business.",
          "Housing is the biggest single difference. A dormitory is cheaper than a private one-room, a Seoul room can cost twice a regional one, and the deposit is paid up front and returned only at the end of the contract, if nothing is damaged."
        ]
      },
      {
        "heading": "Checklist before you commit",
        "paragraphs": [
          "Six questions worth answering before you file:"
        ],
        "items": [
          "Is the major taught in English or Korean, and what TOPIK level is needed",
          "Yearly tuition after scholarships, not the list price",
          "Is there a dormitory for first-year students, and at what price",
          "Does the school run a career office for international students, and in Korean or English",
          "Graduation and employment rates for international students",
          "Where graduates of that department work now"
        ]
      }
    ],
    "faq": [
      {
        "q": "Is a higher-ranked school harder to graduate from?",
        "a": "Not necessarily, but the pressure differs. Top schools often require attendance and a minimum GPA to keep your visa extension, and some departments fail many students. The bigger worry is tuition and living costs, so budget the four years before choosing."
      },
      {
        "q": "Seoul or a regional university?",
        "a": "On a tight budget, a regional school saves about 1.6 million won a year in tuition and has a funds threshold 4 million lower. If you need internships, industry contacts or an environment with many foreign students, Seoul still pays off, as long as the budget covers the higher deposit and rent."
      },
      {
        "q": "Should you choose a school by ranking?",
        "a": "Use rankings to shorten the list, not to decide. Look at the subject rank, the tuition after scholarships and the location. A school ranked 300th in the regions with a 70 percent scholarship can be a better deal than a top-100 Seoul school you borrow money to attend, especially in a field where employers hire by portfolio."
      }
    ]
  },
  "xep-hang-dai-hoc-han-quoc-hieu-the-nao": {
    "title": "Reading Korean university rankings: QS, JoongAng and BK21",
    "description": "QS, JoongAng and BK21 measure three different things. How to read Korean university rankings and use them to choose a school without being misled.",
    "sections": [
      {
        "heading": "Three rankings you will meet",
        "paragraphs": [
          "Searching for a Korean school turns up three names: **QS**, the **JoongAng Ilbo** table and **BK21**. They are not the same kind of thing: QS and JoongAng rank universities, while BK21 is a research funding program. Misreading this leads to choosing a school on impression.",
          "This article explains what each table measures, where the numbers come from, and how to use them if you are not inside the education industry."
        ]
      },
      {
        "heading": "What does QS measure, and why do older schools gain?",
        "paragraphs": [
          "QS ranks more than 1,500 universities on nine indicators. The heaviest are **academic reputation at 30 percent** and **citations per faculty at 20 percent**, followed by employer reputation, faculty-student ratio and internationalisation.",
          "Because 30 percent is a survey of academics worldwide, long-established schools start ahead. Younger schools strong in research but with little name recognition often place below their real strength, which is why a low QS number is not proof of a weak program.",
          "One detail is easy to miss: the QS 2027 table was published in mid-2026, so a number on a blog may be from the previous cycle. Check the QS site or the announcement article for the year you are reading, and note the date on any comparison blog."
        ]
      },
      {
        "heading": "Korea's top group in QS 2027",
        "paragraphs": [
          "The figures below come from the table published in mid-2026, ranked by world position:"
        ],
        "table": {
          "head": [
            "University",
            "World rank",
            "Change from 2026"
          ],
          "rows": [
            [
              "Seoul National",
              "38",
              "Unchanged"
            ],
            [
              "Yonsei",
              "42",
              "Up 8"
            ],
            [
              "Korea University",
              "52",
              "Up 9"
            ],
            [
              "KAIST",
              "65",
              "Back in the table"
            ],
            [
              "POSTECH",
              "106",
              "Down 4"
            ],
            [
              "Sungkyunkwan",
              "108",
              "Up 18"
            ],
            [
              "Hanyang",
              "155",
              "Up 4"
            ]
          ]
        }
      },
      {
        "heading": "How is JoongAng different from QS?",
        "paragraphs": [
          "JoongAng Ilbo ranks inside Korea. In 2026 it assessed 55 universities out of about 190 four-year institutions, on a 240-point scale. Korea University and Yonsei tied for first with 183 points, SNU came third with 181, ending a ten-year run at the top.",
          "The score is split across research, educational environment, student outcomes and reputation, and the weights differ from QS on purpose. KU led student outcomes with a 71.8 percent net employment rate and a 90.2 percent job retention rate; Yonsei led faculty research with 621.5 billion won in external funding. QS does not measure either."
        ]
      },
      {
        "heading": "What is BK21, and what is it not?",
        "paragraphs": [
          "**BK21** (Brain Korea 21) is a government funding program launched in 1999, now in its fourth phase from 2020 to 2027. The money goes mainly to master's and doctoral students and young researchers.",
          "So BK21 does not rank universities. A department inside BK21 has funding, scholarships and international publication requirements; that is a good signal for graduate study, not a way to compare schools."
        ]
      },
      {
        "heading": "Three rules for using rankings",
        "paragraphs": [
          "For an outsider, three rules are enough to keep numbers from steering you:",
          "A school ranked 300th with the right department inside BK21 and a 70 percent scholarship is often a more practical choice than a top-100 school you borrow money to attend.",
          "For undergraduate study, also look at employment rates and the alumni network; for a master's, look at the supervisor and the lab budget. A ranking is only the start of that question, and the answer usually comes from a professor or a graduate, not from the table."
        ],
        "items": [
          "Compare inside one table, never QS against JoongAng",
          "Read the subject rank before the overall rank",
          "Read the indicators, not just the number: a climb on employer reputation differs from one on research",
          "Check the publication year, since QS 2027 came out in mid-2026"
        ]
      }
    ],
    "faq": [
      {
        "q": "Which is more reliable, QS or JoongAng?",
        "a": "Both publish their method, but they measure different things. QS leans on international reputation and research, JoongAng on domestic outcomes such as employment and the learning environment. If you plan to work in Korea, JoongAng is more useful; if you plan an international career, QS is better known to foreign employers."
      },
      {
        "q": "Is a school missing from the rankings a weak school?",
        "a": "No. QS lists schools that meet its data requirements and choose to take part; many small specialist schools do not. Look at the curriculum, the faculty and where graduates work before drawing a conclusion, and ask the school for the last two years of placement data."
      },
      {
        "q": "Does BK21 help you get a scholarship?",
        "a": "Indirectly, yes. A BK21 department has a budget for student stipends and international publication requirements, so the chance of funding is higher. At interview, ask the supervisor directly whether the department is in BK21 and what the monthly stipend is."
      }
    ]
  },
  "hoc-phi-dai-hoc-han-quoc": {
    "title": "University tuition in Korea: national, private, STEM and arts",
    "description": "Korean university tuition in 2026: about 6 million KRW a year at national schools, 3.8 to 8.2 million KRW per semester at private ones. How majors differ.",
    "sections": [
      {
        "heading": "How much is university tuition in Korea?",
        "paragraphs": [
          "In Korea, tuition is charged per semester and depends on the type of school and the major. National universities such as SNU take an average of about **6,034,163 KRW per year** at undergraduate level, according to the figure the school publishes for 2024. Private universities charge 3.8 to 8.2 million KRW per semester, two to three times as much.",
          "The published figure is tuition only. Each school adds a one-off entrance fee, a student fee and a facilities fee charged every semester, so the real total is usually above the price list."
        ]
      },
      {
        "heading": "How big is the gap between national and private?",
        "paragraphs": [
          "The difference comes from funding. National universities receive a state budget, so tuition stays low, while private universities live on tuition and money from the founding conglomerate. For the same major, private tuition is usually one and a half to two times the national rate.",
          "A business major at SNU told the university's news site that her tuition was about 2.5 million KRW per semester. The same major at a large private university in Seoul already costs more than 4.5 million KRW.",
          "The table below comes from the official 2026 fee charts of two large private universities, for students from the second year onward."
        ],
        "table": {
          "head": [
            "University",
            "Major",
            "Tuition per semester (KRW)"
          ],
          "rows": [
            [
              "Yonsei",
              "Humanities and social sciences",
              "4,556,000"
            ],
            [
              "Yonsei",
              "Natural sciences",
              "5,297,000"
            ],
            [
              "Yonsei",
              "Engineering",
              "6,004,000"
            ],
            [
              "Yonsei",
              "Music",
              "6,727,000"
            ],
            [
              "Korea University",
              "Humanities and social sciences",
              "3,846,000"
            ],
            [
              "Korea University",
              "Engineering",
              "5,229,000"
            ],
            [
              "Korea University",
              "Fine arts",
              "6,036,000"
            ]
          ]
        }
      },
      {
        "heading": "How much more do STEM and arts majors cost?",
        "paragraphs": [
          "Inside one university, the more a major needs laboratories, equipment or studios, the higher the tuition. At Yonsei the gap between a social science major and engineering is almost 1.5 million KRW per semester, about 3 million KRW a year.",
          "Arts can cost more than engineering because of rehearsal space, instruments and materials. A programme taught entirely in English, such as Yonsei's Underwood International College, sits at the top of the chart at 8,202,000 KRW per semester.",
          "Humanities and education are the cheapest, so if your budget is tight they are the easier choice."
        ]
      },
      {
        "heading": "What else do you pay besides tuition?",
        "paragraphs": [
          "Tuition is not the only item. When you budget for an academic year, add the costs below.",
          "None of them is large alone, but together they can add a few million KRW a year, especially if you live outside a dormitory."
        ],
        "items": [
          "**Entrance fee**, charged once on entry, and different by school and major.",
          "Student fee, facilities fee and the school's accident insurance, charged every semester.",
          "Dormitory at 195,000 to 302,000 KRW per month, or a higher rent outside campus.",
          "**National health insurance** at 79,320 KRW per month for international students.",
          "Books, handouts and practice materials, heaviest in engineering, medicine and arts."
        ]
      },
      {
        "heading": "How can you pay less?",
        "paragraphs": [
          "The most common route is a university scholarship. Private universities usually cut part or all of the tuition for international students with a high GPA or a high TOPIK level, and keep the discount each semester as long as grades hold.",
          "The government **GKS** scholarship pays full tuition plus a living allowance, but it is competitive and opens once a year. Without a scholarship, add housing and food: one student renting near campus in Seoul paid 550,000 KRW for rent and about 400,000 KRW for food per month."
        ]
      }
    ],
    "faq": [
      {
        "q": "What does one year of private university tuition cost?",
        "a": "For humanities and social sciences at large Seoul universities, tuition runs about 3.8 to 4.6 million KRW per semester, so close to 8 to 9 million KRW a year. Engineering and music are higher, 5 to 7 million KRW per semester. Adding both semesters, a year of tuition usually lands between 8 and 14 million KRW."
      },
      {
        "q": "Can international students get a tuition discount?",
        "a": "Yes. Most private universities run their own scholarships for international students, judged on GPA, TOPIK level or a recommendation letter. The discount runs from part of the tuition to all of it, and usually requires a minimum GPA each semester. Ask the international office when you apply so you know the exact conditions."
      },
      {
        "q": "Does tuition rise every year?",
        "a": "It can rise, but slowly and within the government cap on tuition increases. Each school publishes a new fee chart for every academic year, usually early in the year. So do not budget four years from last year's chart. Add a margin and check the current chart on the university website before you commit."
      }
    ]
  },
  "ky-tuc-xa-dai-hoc-han-quoc": {
    "title": "Korean university dorms: room types, prices, sign-up and house rules",
    "description": "Korean university dorms cost 195,000 to 302,000 KRW a month at Hanyang in 2026. How to apply, what room types exist and the rules you must follow.",
    "sections": [
      {
        "heading": "How much does a Korean university dorm cost?",
        "paragraphs": [
          "Dorm prices depend on how many people share a room and on the school. At Hanyang University, first semester of 2026, a four-person room is **195,000 KRW per month** and a two-person room 302,000 KRW, management fee included. Per semester that is 754,000 KRW and 1,168,000 KRW.",
          "That is the cheapest housing option, far below renting near campus, so dorms fill up before every semester."
        ]
      },
      {
        "heading": "What room types are there?",
        "paragraphs": [
          "Most Korean dorms offer one, two, three and four-person rooms, and some have blocks reserved for international students. According to the Study in Korea guide, the two-person room is the standard type, and a semester costs roughly 450,000 to 1,500,000 KRW depending on the school.",
          "The table below is Hanyang's published price for the first semester of 2026, in KRW."
        ],
        "table": {
          "head": [
            "Room type",
            "Per month",
            "Per semester",
            "Semester plus vacation"
          ],
          "rows": [
            [
              "Single",
              "404,000",
              "1,562,000",
              "2,343,000"
            ],
            [
              "Two-person",
              "302,000",
              "1,168,000",
              "1,751,000"
            ],
            [
              "Three-person",
              "259,000",
              "1,001,000",
              "1,502,000"
            ],
            [
              "Four-person",
              "195,000",
              "754,000",
              "1,131,000"
            ]
          ]
        }
      },
      {
        "heading": "How do you apply?",
        "paragraphs": [
          "Applications open in rounds, usually February for the first semester and August for the second. You submit the school's form with your ID documents and pay the fee to hold the room. The default **six-month contract** means you reapply at the end of each semester if you want to stay.",
          "First-year international students often get priority, but not every school guarantees a place. If you want to stay through the vacation, choose the semester-plus-vacation package from the start, because dorms close for a few days between terms for maintenance.",
          "On check-in you pay a small deposit, refunded when you leave the room clean and without penalty points."
        ]
      },
      {
        "heading": "How strict are the hours and the house rules?",
        "paragraphs": [
          "Dorm rules in Korea are much tighter than in a rented room. At Hanyang, night-duty staff work until 23:00 each day, or 24:00 in the happiness dorm, and rooms are inspected at least twice a semester, even when you are out. Breaches earn **penalty points**, and enough points means leaving the dorm.",
          "The banned list is long: alcohol including non-alcoholic beer, cooked food, electric stoves, kettles, electric blankets, fridges, TVs and personal Wi-Fi routers. Cooking is allowed only in designated areas.",
          "Not every school sets a **curfew**. Some lock the gate after 1 a.m., others allow 24-hour access by card but log every entry. Read your school's rules before you apply."
        ]
      },
      {
        "heading": "What if you do not get a dorm place?",
        "paragraphs": [
          "The next option is a boarding house with breakfast and dinner, around 300,000 to 550,000 KRW a month, or a gosiwon at a similar price with no meals.",
          "A gosiwon is cheap and needs no big deposit, but the room is only 2 to 3 square metres, soundproofing is poor and many share a bathroom. For a long stay with a budget, a private studio is more comfortable but needs a large deposit."
        ]
      }
    ],
    "faq": [
      {
        "q": "Is a Korean university dorm compulsory?",
        "a": "No, except where a programme or scholarship requires dorm living in the first year. Students are free to rent outside if places run out. Still, a dorm is cheaper and safer for a new arrival, so many students stay one or two semesters before moving out."
      },
      {
        "q": "Can you cook in a Korean dorm?",
        "a": "Usually not, or only in a designated shared kitchen. Many schools ban rice cookers, hot plates and kettles in rooms for fire safety, and ban cooked food in the room too. Breaches earn penalty points and the items are confiscated without return. Check your own school's rules before you pack."
      },
      {
        "q": "Do dorms close during vacations?",
        "a": "Many schools close for days or weeks between semesters for maintenance, and some close for the whole summer break unless you buy the extended package. If you plan to work or study through the break, sign up for the semester-plus-vacation option from the start, or arrange temporary housing for that period."
      }
    ]
  },
  "thue-nha-o-han-quoc-sinh-vien": {
    "title": "Renting in Korea as a student: one-room, gosiwon, share house",
    "description": "Renting in Korea: a gosiwon needs a 100,000 KRW deposit, a one-room near campus 10 million KRW plus 700,000 KRW a month. Contracts and deposit traps.",
    "sections": [
      {
        "heading": "Renting in Korea: which option fits you?",
        "paragraphs": [
          "There are four main choices. A **gosiwon** is cheapest: deposit from 100,000 KRW, rent 300,000 to 500,000 KRW a month, utilities usually included. A **one-room** is more private but needs a 5 to 10 million KRW deposit and 700,000 KRW a month near campus in Seoul. Share houses and boarding houses sit between the two.",
          "Which one you pick depends on how long you stay and how much cash you have. New arrivals often take a gosiwon or a dorm for one semester, learn the area, then rent a studio."
        ]
      },
      {
        "heading": "How does the deposit work?",
        "paragraphs": [
          "The deposit, called **보증금**, is paid up front and returned when the contract ends. In Korea it is much larger than in most countries, and the trade-off is clear: a bigger deposit means lower monthly rent. In Sinchon, landlords said a room with a 500,000 KRW deposit costs about 50,000 KRW more per month than one with a 1 million KRW deposit.",
          "There is also **jeonse**, a large lump sum covering most of the property's value with no monthly rent, and a semi-jeonse version with a bigger deposit and lower rent. Students rarely have that kind of money, but it helps to recognise the offer."
        ]
      },
      {
        "heading": "What housing costs today",
        "paragraphs": [
          "The table below gathers prices reported in Korean press surveys and in the Study in Korea guide. Prices vary by area, floor and condition, so use it for budgeting only.",
          "Note that rent excludes electricity, gas and internet in most one-rooms. Building management fees are billed separately, around 70,000 to 80,000 KRW a month near universities."
        ],
        "table": {
          "head": [
            "Housing type",
            "Deposit (KRW)",
            "Monthly rent (KRW)",
            "Note"
          ],
          "rows": [
            [
              "Gosiwon",
              "100,000",
              "300,000 - 500,000",
              "Utilities included, room 2-3 sq m"
            ],
            [
              "Boarding house with meals",
              "450,000",
              "550,000",
              "Breakfast and dinner included"
            ],
            [
              "One-room near campus",
              "10,000,000",
              "700,000",
              "Plus 80,000 management fee"
            ],
            [
              "Average Seoul one-room",
              "10,000,000",
              "720,000",
              "Under 33 sq m"
            ],
            [
              "Share house",
              "20,000,000",
              "450,000",
              "Shared kitchen and bathroom"
            ],
            [
              "Co-living",
              "5,000,000",
              "600,000",
              "Gym and shared lounge"
            ]
          ]
        }
      },
      {
        "heading": "The contract and what to do after signing",
        "paragraphs": [
          "A Korean lease usually runs two years, with clauses on the deposit and the move-out date. Read the refund clause, the repair conditions and who pays for repairs. If your Korean is not strong enough, ask the university international office or a classmate to check it before you sign.",
          "After moving in you must report the address change within 14 days. University guidance puts the fine for a late report at up to 1 million KRW, and the address on your residence documents must match the lease when you extend your visa.",
          "With an agent you pay a one-off commission based on the contract value. Keep the receipt and the signed contract, because they are your only evidence if the deposit is disputed."
        ]
      },
      {
        "heading": "Traps to avoid",
        "paragraphs": [
          "The biggest risk is losing the deposit. Landlords who pay late or not at all are real, especially on short contracts with foreign tenants who do not know the procedure. Protect yourself with a registered contract, a bank transfer instead of cash, and photos of the room on the day you move in.",
          "The second risk is a fake listing. Students have lost deposits to rentals that did not exist. Deal only with licensed agents, or view the room in person before sending money.",
          "In a gosiwon, check the fire exit and the smoke alarm before you sign: rooms are tiny, corridors are narrow and many people share the floor."
        ]
      }
    ],
    "faq": [
      {
        "q": "How much money does a student need for a private room?",
        "a": "A one-room near campus in Seoul usually needs a 5 to 10 million KRW deposit, plus the first month and the agent's fee. As a rough rule, have at least 12 million KRW before you start viewing. If that is out of reach, a gosiwon with a 100,000 KRW deposit is the starting option."
      },
      {
        "q": "Can you rent without a residence card?",
        "a": "Yes, but it is harder. Many landlords and agents ask for the alien registration card because the address has to be registered with immigration. For the first weeks you can stay in a dorm, a gosiwon or with friends, then sign a long lease once the card arrives. Do not send a large deposit before you hold the documents."
      },
      {
        "q": "Is the deposit returned in full?",
        "a": "Usually yes, if the room is in its original state and you give notice before the contract ends. The landlord may deduct repairs for damage you caused, but not for normal wear. Photograph the room at move-in and move-out, and keep the contract and the transfer receipt as evidence."
      }
    ]
  },
  "bao-hiem-y-te-han-quoc-sinh-vien": {
    "title": "Mandatory health insurance for students in Korea: cost and use",
    "description": "Since 2021 international students in Korea must join national health insurance, 79,320 KRW a month in 2026. How to pay, how to use it, and visa consequences.",
    "sections": [
      {
        "heading": "Must international students join health insurance?",
        "paragraphs": [
          "Yes. From 1 March 2021, D-2 students and D-4 language trainees lost their exemption and became liable for **national health insurance** like Korean residents. Until 28 February 2021 this group relied on school insurance.",
          "You do not enrol yourself. Once your alien registration is complete and your residence card is issued, the system **automatically** registers you and sends the bill to the address you declared."
        ]
      },
      {
        "heading": "How much is the premium in 2026?",
        "paragraphs": [
          "Korea University's notice puts the 2026 student premium at **79,320 KRW per month**, up from 76,390 KRW in 2025. The premium is calculated on declared income and assets, but students with no income pay the standard rate.",
          "The figure can differ slightly between individuals because of how the insurer calculates it. If your bill shows another amount, call the insurance service's foreign-language line instead of ignoring it."
        ]
      },
      {
        "heading": "How do you pay, and what happens if you are late?",
        "paragraphs": [
          "The bill arrives monthly and must be paid by the 25th for the following period. You can pay by bank transfer, automatic debit from a Korean account, card, or the QR code on the bill.",
          "Paying late costs more than treatment rights: it affects your residence paperwork. Universities state plainly that unpaid premiums can get a visa extension refused, and Korean health insurance does not refund premiums when you leave the country."
        ],
        "table": {
          "head": [
            "Item",
            "Rule"
          ],
          "rows": [
            [
              "2026 premium",
              "79,320 KRW per month"
            ],
            [
              "2025 premium",
              "76,390 KRW per month"
            ],
            [
              "Payment deadline",
              "25th of each month for the next period"
            ],
            [
              "Payment methods",
              "Transfer, direct debit, card, QR code"
            ],
            [
              "Enrolment",
              "Automatic once the residence card is issued"
            ],
            [
              "Late payment",
              "Visa extension blocked, treatment limited"
            ],
            [
              "Refund",
              "None when you leave Korea"
            ]
          ]
        }
      },
      {
        "heading": "How do you use it at a clinic?",
        "paragraphs": [
          "Show your residence card or insurance number at the desk; the hospital checks the system and bills only your share. The rest is paid to the hospital directly, so you do not front the money and wait for a refund.",
          "Korean care runs in **three tiers**. Clinics and public health centres are tier one, hospitals with four or more departments are tier two, and large university hospitals are tier three. Going straight to tier three without a referral from tier one or two means a higher initial consultation fee.",
          "Medicine bought at a pharmacy outside the hospital is often not fully covered, so ask the price first. For minor problems a neighbourhood clinic is cheaper and faster than a big hospital."
        ]
      },
      {
        "heading": "Can school insurance replace it?",
        "paragraphs": [
          "No. The school's accident insurance is still required at enrolment, and it covers only part of accident costs. It does not replace national health insurance.",
          "If you have a condition that needs monitoring, or want care at an international clinic, you can buy private cover to fill the gaps national insurance leaves. The mandatory layer is still national insurance, and every visa extension checks it."
        ]
      }
    ],
    "faq": [
      {
        "q": "Do I pay insurance if I stay less than six months?",
        "a": "On a D-2 study visa or a D-4 language course you are in the mandatory group and are registered automatically once the residence card is issued, without waiting six months as other foreigners do. If you stay short-term on a different visa, other rules apply, so ask the insurer or your school directly."
      },
      {
        "q": "Is there a penalty for not paying?",
        "a": "Yes, mostly through your paperwork. Unpaid premiums can get a visa extension or status change refused until the balance is cleared. You also lose treatment cover and pay the full bill if you are hospitalised. Paying monthly on time is far cheaper than one emergency visit."
      },
      {
        "q": "What happens if I leave Korea and come back?",
        "a": "If you leave for more than a month your membership usually ends, and premiums already paid are not refunded. When you return to study, the system registers you again against the new residence card. If you only leave for a short break, keep paying so your cover is not interrupted."
      }
    ]
  },
  "mo-tai-khoan-ngan-hang-han-quoc": {
    "title": "Opening a Korean bank account: documents, transfer limits, apps",
    "description": "A Korean bank account needs a passport and residence card. You can send up to 50,000 USD a year without proof, over 5,000 USD per transfer needs documents.",
    "sections": [
      {
        "heading": "What documents do you need to open a Korean bank account?",
        "paragraphs": [
          "You need your passport, your **residence card**, and usually a certificate of enrolment or student ID. Go to a branch counter during business hours, fill in the form, sign, and get the account number the same day. Banks open from 9:00 to 16:00 on weekdays.",
          "Without a residence card, some branches still open a limited account on a passport, but with reduced features. The reliable route is to wait for the card and open it once."
        ]
      },
      {
        "heading": "Can you open one before the residence card arrives?",
        "paragraphs": [
          "Yes, but with limits. An account opened on a passport usually cannot register for online banking, cannot receive salary transfers and cannot be used for identity verification. Some banks also want a Korean phone number in your own name.",
          "So the sensible order is: arrive, complete alien registration within 90 days, collect the residence card, get a phone contract in your name, then open the full account. Doing it out of order means a second trip to the bank."
        ]
      },
      {
        "heading": "How much can you send home?",
        "paragraphs": [
          "According to the Study in Korea guide, foreigners may remit up to **50,000 USD per year** without supporting documents. Above that, the bank asks for proof of where the money came from.",
          "Per transaction, anything over 5,000 USD also needs documents, even if the yearly total stays under the cap. Fees differ by bank and by channel, so compare before sending a large amount. If you send money home every month, ask the bank about a recurring transfer plan to cut the fees."
        ],
        "table": {
          "head": [
            "Task",
            "Documents or limit"
          ],
          "rows": [
            [
              "Opening an account",
              "Passport, residence card, certificate of enrolment"
            ],
            [
              "Counter hours",
              "9:00 to 16:00, Monday to Friday"
            ],
            [
              "Remittance per year",
              "Up to 50,000 USD without documents"
            ],
            [
              "Single transfer above 5,000 USD",
              "Proof of source required"
            ],
            [
              "Above 50,000 USD a year",
              "Bank-specific paperwork"
            ],
            [
              "Online banking setup",
              "Residence card plus a phone number in your name"
            ]
          ]
        }
      },
      {
        "heading": "Banking apps and payment wallets",
        "paragraphs": [
          "Korean banks use their own apps, with a password and a digital certificate, plus an **OTP** code or biometric check for each transfer. The prerequisite is a phone number registered to you, so set up a contract SIM first.",
          "Wallets such as KakaoPay or Toss are handy for coffee and food, but both need identity verification with a residence card and a Korean number. A bank debit card usually covers daily spending, so a wallet is optional."
        ]
      },
      {
        "heading": "Common mistakes",
        "paragraphs": [
          "The most common one is registering a dorm address at the bank, moving out, and never updating it. When you extend a visa or need bank mail, the records no longer match and you end up making repeat trips.",
          "The second is lending your account or receiving money for someone else. In Korea that is treated as a criminal matter, and foreign students are a frequent target of the recruiters who ask.",
          "Finally, do not leave the account dormant. An account with no activity for months can go **dormant**, and you have to visit a branch to reactivate it."
        ]
      }
    ],
    "faq": [
      {
        "q": "How long does it take to open a Korean bank account?",
        "a": "With complete documents you can open it in one branch visit, about 30 to 60 minutes, and get the account number immediately. The debit card usually arrives in one to two weeks at the address you gave. The real wait is the residence card, which can take weeks after arrival."
      },
      {
        "q": "Can a student open more than one account?",
        "a": "In principle yes, but there is little reason to. Each bank has its own process and all require the residence card and a phone number in your name. Open one main account for scholarships, part-time wages and insurance payments, and add another only for a clear need such as a credit card."
      },
      {
        "q": "Will the bank ask where my money came from?",
        "a": "For small amounts, usually not. Banks start asking when a single transfer passes 5,000 USD or the yearly total passes 50,000 USD. Proof can be an employment contract, pay slips or a scholarship certificate. Keep those documents from the start so you never have to explain later."
      }
    ]
  },
  "sim-dien-thoai-han-quoc-du-hoc-sinh": {
    "title": "SIM cards and phone contracts in Korea for international students",
    "description": "Korean SIM cards: prepaid works on a passport, a contract needs the residence card. Compare documents, monthly cost and what a local number unlocks for you.",
    "sections": [
      {
        "heading": "Prepaid SIM or a monthly contract?",
        "paragraphs": [
          "Right after arrival you buy a **prepaid SIM** with your passport, working within days and needing no residence card. Once the card is issued, switch to a **monthly contract** to get a number in your name, banking access, identity verification and cheaper data plans.",
          "Many students stay on prepaid out of inertia, then hit a wall when opening a bank account or using delivery apps, because those services need a number registered to you."
        ]
      },
      {
        "heading": "What documents do you need to buy a SIM?",
        "paragraphs": [
          "The Study in Korea guide says foreigners need a passport or residence card to activate a phone, and someone else can apply on your behalf if they bring both sets of documents. The shop copies the documents and registers the line in your name.",
          "For prepaid SIMs sold at the airport or convenience stores, a passport is enough. For a monthly contract you must have a valid **residence card**, and some shops also ask for a certificate of enrolment to apply student discounts."
        ]
      },
      {
        "heading": "How do prepaid and contract plans differ?",
        "paragraphs": [
          "The real difference is not price but what the line can do. The table below sums up each type.",
          "The monthly cost of a contract depends on the data plan, usually from tens of thousands to more than 100,000 KRW. Students in Seoul typically spend about 30,000 to 60,000 KRW a month on mobile. If you spend most of your time on school and home Wi-Fi, a small data plan is enough and cheaper than an unlimited one."
        ],
        "table": {
          "head": [
            "Task",
            "Prepaid SIM",
            "Monthly contract"
          ],
          "rows": [
            [
              "Documents",
              "Passport",
              "Residence card"
            ],
            [
              "Number in your name",
              "No",
              "Yes"
            ],
            [
              "Open a bank account",
              "No",
              "Yes"
            ],
            [
              "Identity checks, wallets",
              "No",
              "Yes"
            ],
            [
              "Term",
              "Per plan, renewed monthly",
              "Usually 24 months"
            ],
            [
              "Monthly cost",
              "Plan-dependent, paid upfront",
              "Plan-dependent, billed later"
            ]
          ]
        }
      },
      {
        "heading": "What to check in a monthly contract",
        "paragraphs": [
          "The common contract runs **24 months** with a handset subsidy. Cancel early and the carrier claws back the subsidy in proportion to the months left, so do not sign if you are in Korea for one year.",
          "Check three things: the contract length, the subsidy amount and the cancellation terms. Beyond the three big carriers, budget MVNOs offer much cheaper plans but have fewer shops and little foreign-language support.",
          "Set up automatic debit from your bank account so the line is not cut for a missed payment, and keep a copy of the contract to port your number later."
        ]
      },
      {
        "heading": "What does a Korean number unlock?",
        "paragraphs": [
          "A number in your own name is the key to almost every digital service in Korea. You need it to open online banking, receive transfer OTPs, register KakaoPay, book a taxi, order food and log in to the university portal.",
          "Many services also re-verify by phone whenever you log in on a new device, so changing numbers repeatedly means starting over. When you leave for good, cancel the contract at a shop rather than abandoning the number, because unpaid bills can follow you back."
        ]
      }
    ],
    "faq": [
      {
        "q": "Is an airport SIM more expensive?",
        "a": "Usually a few tens of percent more than a city shop, in exchange for data the moment you land. If you only need a few days of calls and maps, the airport is reasonable. If you are staying, take a short plan and switch to a contract once the residence card arrives."
      },
      {
        "q": "Can a prepaid SIM open a bank account?",
        "a": "No, or only with difficulty. The bank needs a number registered to you to send OTPs and verify identity, and a prepaid SIM bought on a passport does not meet that. You need the residence card and a phone contract in your name first, then the full account."
      },
      {
        "q": "Do you lose your number when changing carriers?",
        "a": "No, if you port it properly. Request the port at the new shop with your residence card and the old contract papers. The number stays the same, but the old contract may charge an early-termination fee if the handset subsidy is not fully repaid, so ask before signing."
      }
    ]
  },
  "lam-them-du-hoc-sinh-han-quoc": {
    "title": "Part-time work for students in Korea: hour caps, permits, pay",
    "description": "Foreign students in Korea may work 10 to 30 hours a week depending on TOPIK level and degree. The 2026 minimum wage is 10,320 KRW an hour, 10,700 from 2027.",
    "sections": [
      {
        "heading": "How many hours can a student work?",
        "paragraphs": [
          "The number depends on your degree level and Korean level. Third and fourth-year undergraduates need **TOPIK 4** to work 25 hours a week on weekdays, with no weekend cap and 30 hours a week during vacations. Language students must wait six months before applying, and get a lower cap.",
          "If you have not reached the Korean level required for your course, you get 10 hours a week, or 15 at postgraduate level. That is very little, barely one short weekend shift."
        ]
      },
      {
        "heading": "Hour caps by course level",
        "paragraphs": [
          "The table comes from the official Study in Korea guidance on part-time work for international students, for people who hold the required Korean certificate and have the school's confirmation.",
          "The last column means the ceiling for Saturday, Sunday or the break between semesters."
        ],
        "table": {
          "head": [
            "Course",
            "Korean requirement",
            "Weekdays",
            "Weekends and vacations"
          ],
          "rows": [
            [
              "D-4 language course, after 6 months",
              "TOPIK 2",
              "20 hours",
              "25 hours"
            ],
            [
              "Associate degree",
              "TOPIK 3",
              "25 hours",
              "No weekend cap, 30 hours in vacations"
            ],
            [
              "Undergraduate year 1-2",
              "TOPIK 3",
              "25 hours",
              "No weekend cap, 30 hours in vacations"
            ],
            [
              "Undergraduate year 3-4",
              "TOPIK 4",
              "25 hours",
              "No weekend cap, 30 hours in vacations"
            ],
            [
              "Master and PhD",
              "Not required",
              "30 hours",
              "No weekend cap, 35 hours in vacations"
            ]
          ]
        }
      },
      {
        "heading": "How do you get the permit?",
        "paragraphs": [
          "You must **apply before you start**, not after. The process has four steps: sign an employment contract stating the hourly wage, get the part-time work confirmation form signed by the university's international student officer, file online or at the immigration office, then collect the sticker or printed permit.",
          "The file includes your passport, residence card, application form, the school's confirmation, a transcript or attendance certificate, a Korean certificate if you have one, the employer's business registration and the contract.",
          "Most universities want the application at least five days before your first shift. If you change workplace, you must apply again; you cannot simply move."
        ]
      },
      {
        "heading": "How much does part-time work pay?",
        "paragraphs": [
          "The floor is the minimum wage. In 2026 it is **10,320 KRW an hour**, equal to 82,560 KRW for an eight-hour day and 2,156,880 KRW a month on the 209-hour standard. From 1 January 2027 it rises to 10,700 KRW an hour.",
          "Most student jobs pay the minimum or slightly above. Work that needs good Korean, such as waiting tables, reception or in-house tutoring, pays more, while dishwashing, packing and flyering sit near the floor.",
          "Keep a record of your weekly hours. If an employer underpays or pushes you past the permitted hours, you can refuse the excess and tell your school, because the person who pays the heaviest price in an inspection is you."
        ]
      },
      {
        "heading": "What happens if you break the rules?",
        "paragraphs": [
          "Working without a permit or beyond the hour cap brings an administrative penalty. Study in Korea guidance puts the maximum fine for unpermitted work at **30 million KRW**, and the permit can be revoked.",
          "Worse, working in construction without permission leads to deportation regardless of how many times you have done it. Other barred sectors include entertainment work and anything that is not the simple labour normally open to students.",
          "The breach also goes on your immigration record, affecting your next visa extension and any future work visa application."
        ]
      }
    ],
    "faq": [
      {
        "q": "Can first-year students work part-time?",
        "a": "Yes, from the first semester, as long as you hold the Korean certificate required for your course and the school confirms it. First and second-year undergraduates need TOPIK 3 for 25 hours a week. Without a certificate you get 10 hours a week until you pass the test."
      },
      {
        "q": "Does part-time work affect my visa?",
        "a": "Yes, both ways. Working with a permit and within the cap has no effect, and can even help an extension by showing you support yourself. Working without a permit or over the cap brings a fine, an immigration record and possibly a refused extension or a removal order."
      },
      {
        "q": "Can you work two jobs at once?",
        "a": "Yes, if the combined hours stay under your cap and both workplaces are on the permit. Each workplace must be declared separately, and you must apply again when adding a second job. Working at a second place without declaring it counts as unpermitted work there."
      }
    ]
  },
  "chuyen-truong-chuyen-nganh-han-quoc": {
    "title": "Changing university or major in Korea: conditions and visa risk",
    "description": "Changing university in Korea means a new admission and a report within 14 days. Changing major is decided in January with a 40% quota of places. Visa risks.",
    "sections": [
      {
        "heading": "Is changing university in Korea easy?",
        "paragraphs": [
          "No. Changing university means being admitted by the new school as a freshman or transfer student, then dealing with immigration. The D-2 visa is tied to your school, so switching schools means changing your residence file, not just your seat.",
          "The mandatory step is reporting the school change within **14 days** of the move, as universities advise. A late report brings a fine and can be treated as a breach of stay conditions.",
          "The easiest window is after one semester ends and before the next begins, because both the admission file and the visa file need transcripts and a certificate from the old school."
        ]
      },
      {
        "heading": "What about changing major at the same school?",
        "paragraphs": [
          "Changing major, called **전과**, is much easier because the visa is untouched. Schools run it once a year, usually announcing the plan in December and taking applications in January, publishing results in early February and applying them from 1 March.",
          "Requirements include enough credits for your year, a high enough GPA and an interview. At Jeonbuk National University grades count for 80% and the interview 20%, and an interview below 60 out of 100 fails.",
          "Each student may change only **once** in their whole degree. If it turns out badly, you can cancel within two semesters, but after a cancellation you cannot apply again."
        ]
      },
      {
        "heading": "Conditions and timing in detail",
        "paragraphs": [
          "The table sums up the main milestones, based on one national university's published rules and university stay guidance. Numbers differ by school, so read your own school's notice.",
          "The quota is the most overlooked point. A receiving department can take at most 40% of its admission quota, and some fields such as medicine, pharmacy and education have almost no places."
        ],
        "table": {
          "head": [
            "Task",
            "Timing",
            "Main condition"
          ],
          "rows": [
            [
              "Report the school change",
              "Within 14 days of the move",
              "Certificate from the new school"
            ],
            [
              "Major-change plan announced",
              "December",
              "Quota per department"
            ],
            [
              "Major-change applications",
              "January",
              "Credits for the year, GPA"
            ],
            [
              "Selection",
              "January, results early February",
              "Grades 80%, interview 20%"
            ],
            [
              "Quota limit",
              "Each round",
              "At most 40% of the receiving quota"
            ],
            [
              "Times you may change",
              "Whole degree",
              "Once"
            ],
            [
              "Cancelling after a change",
              "Within 2 semesters",
              "No second application"
            ]
          ]
        }
      },
      {
        "heading": "Visa risk when you switch",
        "paragraphs": [
          "The biggest risk is the gap between schools. If you take a semester off to wait for a new admission without permission, your stay period keeps running and you may no longer qualify for an extension.",
          "The second risk is your academic file. Extensions rest on transcripts and attendance, so switching mid-degree with weak grades or missing credits makes the next extension harder.",
          "The third is losing your scholarship. The old school's award does not travel with you, and the new school may have no place for a transfer student. Ask before you apply."
        ]
      },
      {
        "heading": "What to prepare before deciding",
        "paragraphs": [
          "First, check how many credits the new school will recognise. Losing nearly a year of credits in a transfer is entirely possible, and it adds both time and money.",
          "Second, compare tuition and graduation requirements, since a private school can cost twice a national one. Third, prepare the financial documents for the new visa file, usually proof of about 20,000 USD or a scholarship certificate."
        ],
        "items": [
          "Request transcripts and an enrolment certificate from the old school before withdrawing.",
          "Ask the new international office, in writing, how many credits will transfer.",
          "Check how long your stay permit has left, keeping at least one semester for paperwork.",
          "Prepare financial documents for the school-change or visa-extension file.",
          "Confirm housing, because a school change often means moving and reporting a new address within 14 days."
        ]
      }
    ],
    "faq": [
      {
        "q": "Do you have to sit an exam to change university?",
        "a": "Yes, almost certainly. The new school assesses you as a transfer applicant, using your university transcript, Korean certificate and sometimes an interview. There is no automatic transfer between schools. Apply early, because transfer quotas are much smaller than freshmen quotas."
      },
      {
        "q": "Does changing major affect the visa?",
        "a": "Usually not, because you stay at the same school under the same D-2 status. But if you switch to a very different field and your study time lengthens, you will need an extension, and that extension looks at the new transcript. Tell the international office so they update your record."
      },
      {
        "q": "Can you transfer while on academic probation?",
        "a": "Very hard. The new school usually wants a clean transcript and confirmation of no disciplinary record. With probation or very low grades, a transfer application is almost always rejected, and immigration also reads it as a sign you cannot maintain student status."
      }
    ]
  },
  "tot-nghiep-dai-hoc-han-quoc-thu-tuc": {
    "title": "Graduating in Korea: papers to collect before you leave",
    "description": "Graduation requirements in Korea, the documents to collect before leaving, how to switch to a D-10 job-seeking visa, and a checklist for accounts and leases.",
    "sections": [
      {
        "paragraphs": [
          "You need enough credits, a passing GPA and the school's exit paperwork. At Seoul National University (SNU), that means at least **130 credits**, including 36 in general education and 39 in the major, a **GPA of 2.0 or higher** overall and in the major, eight semesters of enrollment and an approved graduation thesis.",
          "Numbers differ by school, but the structure is the same: general education, major courses, department requirements and a thesis or exam. Students usually fail to graduate not because of low grades but because one required course is missing. Open your graduation audit on the school portal at the start of your final semester."
        ],
        "heading": "What are the requirements to graduate in Korea?"
      },
      {
        "paragraphs": [
          "The two essential documents are the **certificate of graduation** (졸업증명서) and the **transcript** (성적증명서). Ask for English versions, order several copies, and request cross-page seals if a Vietnamese office will receive them.",
          "Also collect a certificate of enrollment period, a reference letter from your advisor, your TOPIK certificate and semester-by-semester transcripts. These are what master's scholarships, employers and credential reviews ask for later."
        ],
        "heading": "Which documents should you collect before leaving Korea?",
        "table": {
          "head": [
            "Document",
            "What it is for",
            "Note"
          ],
          "rows": [
            [
              "Certificate of graduation",
              "Jobs, further study, notarization in Vietnam",
              "English version, several copies"
            ],
            [
              "Transcript",
              "Scholarships, hiring, credit transfer",
              "Check semesters and GPA"
            ],
            [
              "Enrollment certificate",
              "Proof of residence, insurance",
              "Shows start and graduation dates"
            ],
            [
              "Reference letter",
              "Scholarships, master's",
              "Ask before your professor moves"
            ],
            [
              "TOPIK certificate",
              "Hiring requirements, visas",
              "Original, still valid"
            ]
          ]
        }
      },
      {
        "paragraphs": [
          "SNU issues certificates free through the mySNU portal: print them, download a digital copy, or order by post and pay printing and delivery. Postal orders are usually processed one business day after payment arrives. If a certificate goes into an application packet, ask for a sealed envelope.",
          "Documents used in Vietnam usually need a certified translation, and some offices ask for consular legalization or an apostille. Confirm the requirement before you leave, because fixing paperwork from abroad is slow."
        ],
        "heading": "Where do you order certificates, and how long does it take?"
      },
      {
        "paragraphs": [
          "Your D-2 visa ends when you graduate. To stay, switch to the **D-10 visa** (구직비자) at the immigration office covering your address, applying within about 15 days of graduation. Each grant is six months and can be extended.",
          "Bring your passport, residence card, graduation certificate, a job-search plan and housing documents. Applicants fined more than 2 million won for immigration offences, or who already held D-10 for over six months in the past year, are refused."
        ],
        "heading": "What if you want to stay and look for a job?"
      },
      {
        "paragraphs": [
          "The list below covers the last two weeks, ordered by what people most often forget."
        ],
        "heading": "Checklist before your flight",
        "items": [
          "- Close your bank account, withdraw the balance and get a statement if you need to transfer money.",
          "- End phone and internet contracts and get written confirmation of settlement.",
          "- Hand back your housing, photograph its condition and recover the deposit under the contract.",
          "- Print and back up every important document to a separate drive.",
          "- Get reference letters and your professor's personal contact, not just the department email."
        ]
      }
    ],
    "faq": [
      {
        "q": "Do I have to hand back my residence card?",
        "a": "On a final departure with no valid visa left, the card is normally collected at the border. If you still hold a valid visa or a re-entry permit, you keep the card. Check your status on hikorea before flying home."
      },
      {
        "q": "Is a Korean degree recognized in Vietnam?",
        "a": "Degrees from institutions recognized by Korea's Ministry of Education are generally accepted, but you still need a certified translation and possibly consular legalization. Some employers also ask for transcripts, so confirm the requirements before you leave the country for good."
      },
      {
        "q": "Can I order documents later from Vietnam?",
        "a": "Yes, if the school still issues them to alumni through its online portal. You need your student number or an alumni account and must pay printing and international delivery. It takes longer, and reference letters are almost impossible to obtain once you have left."
      }
    ]
  },
  "du-hoc-he-trai-he-han-quoc": {
    "title": "Summer study and exchange in Korea: programs and costs",
    "description": "How a semester exchange differs from a four to six week summer program, what 2026 summer schools charge, and the real cost of a summer in Korea.",
    "sections": [
      {
        "paragraphs": [
          "**An exchange** is a one or two semester placement nominated by your home university at a partner school. You normally keep paying tuition at home, study in the host's language and transfer the credits back. A summer program is a four to six week course you apply to and pay for yourself, with no nomination needed.",
          "So exchange is cheaper but harder: places are limited, GPA matters and some schools ask for TOPIK. Summer school costs more but is open to almost any university student, including people who only want one summer with credits and a taste of living in Seoul."
        ],
        "heading": "How is a summer program different from a student exchange?"
      },
      {
        "paragraphs": [
          "The three below teach in English, carry credits and accept students from universities outside Korea. Tuition is the published rate for one three-credit course and excludes the application fee."
        ],
        "heading": "Which summer programs are worth considering in 2026?",
        "table": {
          "head": [
            "Program",
            "2026 dates",
            "Tuition, one course",
            "Note"
          ],
          "rows": [
            [
              "Yonsei International Summer School",
              "Jun 29 - Jul 22 or Aug 5",
              "KRW 2,020,000",
              "Over 100 courses, 3 credits each"
            ],
            [
              "Korea University ISC",
              "Jun 27 - Jul 24 or Aug 6",
              "KRW 1,790,000",
              "48 class hours, up to 3 courses"
            ],
            [
              "SNU International Summer Program",
              "Jun 22 - Jul 25",
              "KRW 1,200,000 for 2 credits",
              "Over 70 courses, 5 weeks"
            ]
          ]
        }
      },
      {
        "paragraphs": [
          "Beyond tuition you pay an **application fee**: KRW 100,000 at Yonsei and Korea, KRW 200,000 at SNU. Yonsei on-campus housing for four weeks runs KRW 728,000 to 1,120,000 depending on room type. Add flights, food and transport, and a four-week summer usually lands between KRW 4 and 6 million.",
          "Whether it is expensive depends on credit transfer. If your home university recognizes the course, three summer credits can replace a semester course, which makes the cost far easier to justify than a non-credit trip."
        ],
        "heading": "What does a summer actually cost?"
      },
      {
        "paragraphs": [
          "Yonsei requires that you are enrolled at, or admitted to, a university outside Korea with a GPA of at least 2.0 out of 4.0; graduate students are also eligible. Korea University took applications from January 19 to May 15, 2026. Yonsei had an early deadline of March 12 and a regular deadline of May 7, 2026, with a tuition discount for early applicants.",
          "For an exchange you apply through your own international office, not directly. Ask early about the partner list, the number of places and the credit recognition rules, because those three decide whether the trip is worth it."
        ],
        "heading": "What are the requirements and how do you apply?"
      },
      {
        "paragraphs": [
          "Exchange students usually get a D-2 visa sponsored by the host university. Short summer students may need a **D-2-8 visa** for a course under 90 days, depending on nationality and visa waiver agreements. Vietnamese citizens need a visa before flying and cannot use K-ETA.",
          "Three things people forget: written credit-transfer approval before applying, health insurance covering the whole stay, and the dorm move-in date, which is usually one day before classes start. Book flights close to move-in so you do not pay for extra hotel nights."
        ],
        "heading": "Visas and things people forget"
      }
    ],
    "faq": [
      {
        "q": "Can summer credits transfer?",
        "a": "Yes, if your university has an agreement or you get written approval in advance with the syllabus. Each school caps how many credits transfer and requires a minimum grade, usually a C. Without prior approval it is very hard to claim credit after the program ends."
      },
      {
        "q": "Should I go without a scholarship?",
        "a": "Go if the credits transfer and the course fills a real gap in your major. If it is only for photos, the cost is hard to justify. Some programs offer early-bird discounts or partner-university rates, so ask before you write the idea off."
      },
      {
        "q": "How is a high-school summer camp different?",
        "a": "Programs for school students are usually two to four week Korean language or culture camps without university credit, often run as group tours. The goal is exposure rather than credits, so comparing their fees with university summer schools is misleading."
      }
    ]
  },
  "nganh-ngoai-ngu-han-quoc": {
    "title": "Korean language as a major in Korea: where, what, what next",
    "description": "Korean language, linguistics and translation majors in Korea: which universities are strong, 2026 tuition, TOPIK requirements and jobs after graduation.",
    "sections": [
      {
        "paragraphs": [
          "A language institute teaches you to listen, speak, read and write. A university major **studies the language itself**: historical grammar, phonetics, literature and the methodology of teaching Korean to foreigners. You will read academic papers in Korean and write essays in Korean.",
          "Entry requirements are therefore higher. Most schools ask for TOPIK 3 or above, top schools ask for 4 to 5, and you compete with Korean students in major courses. In return, the degree carries weight if you want to teach, translate or work professionally in Korean."
        ],
        "heading": "How is a Korean major different from a language institute?"
      },
      {
        "paragraphs": [
          "There are five main directions, and they differ in career target, not just in name."
        ],
        "heading": "Which majors are related to Korean?",
        "items": [
          "- 국어국문학: Korean language and literature, with heavy literature and historical grammar content.",
          "- 국어교육: trains teachers of Korean for Korean school students, leading to a teaching licence.",
          "- 한국어교육: teaching Korean to foreigners, often in a department reserved for international students.",
          "- Linguistics or language and cognition: the structure of language, easy to combine with AI and natural language processing.",
          "- 통번역: interpretation and translation, usually a graduate program or a dedicated track at a foreign language university."
        ]
      },
      {
        "paragraphs": [
          "These four represent different paths. Tuition is the published 2026 rate per semester and varies by department."
        ],
        "heading": "Which universities should you consider?",
        "table": {
          "head": [
            "University",
            "Typical major",
            "Tuition per semester",
            "Note"
          ],
          "rows": [
            [
              "Seoul National University",
              "Korean language and literature, Korean education",
              "Average KRW 6,034,163 per year",
              "Low fees, very competitive"
            ],
            [
              "Yonsei University",
              "Korean language and literature",
              "KRW 4,770,000 first semester",
              "KRW 4,556,000 after"
            ],
            [
              "Korea University",
              "Korean language and literature, Korean teaching",
              "School fee table",
              "TOPIK-based scholarships"
            ],
            [
              "Hankuk University of Foreign Studies",
              "KFL: Korean teaching and translation",
              "School fee table",
              "KFL division takes international students only"
            ]
          ]
        }
      },
      {
        "paragraphs": [
          "Humanities cost less than engineering. At Yonsei, Korean language and literature sits in the liberal arts college: **KRW 4,770,000** for the first semester and KRW 4,556,000 after. SNU averages KRW 6,034,163 for a full year, among the lowest of the top schools.",
          "Entry scholarships usually track TOPIK. HUFS gives a full semester of tuition for **TOPIK 6** and half for TOPIK 5. Continuing students can get KRW 700,000 to 1,000,000 for a GPA of 3.5 or above with at least 12 credits."
        ],
        "heading": "What about tuition and scholarships?"
      },
      {
        "paragraphs": [
          "The common paths are teaching Korean in Vietnam, translating and interpreting, localizing content for Korean companies, or working in HR, executive support and project coordination where Korean is required. Some continue to graduate school to teach or research.",
          "A realistic warning: a language degree alone is getting weaker. Ethnic Koreans, Vietnamese raised in Korea and graduates with a second skill compete directly. If you choose this major, pair it with a double major in business, law, tourism or technology, and reach TOPIK 6 before graduating."
        ],
        "heading": "What do graduates do?"
      }
    ],
    "faq": [
      {
        "q": "Can I study this without TOPIK 5 or 6?",
        "a": "Yes, if you get in and keep up. Many schools accept TOPIK 3 with extra language coursework in the first year. Weak Korean still makes literature courses hard, so aim for level 4 or 5 before enrolling rather than after."
      },
      {
        "q": "What is the difference between 한국어교육 and 국어교육?",
        "a": "한국어교육 trains teachers of Korean as a foreign language and suits anyone planning to teach in Vietnam. 국어교육 prepares teachers of Korean language arts in Korean schools, demands near-native Korean and admits very few international students each year, so check the quota first."
      },
      {
        "q": "Is it easy to find a job in Korea with this major?",
        "a": "Not easy. Teaching Korean to Koreans is largely closed to foreigners, and office roles that need Korean often prefer native speakers. Real openings sit in translation, localization, trade with Vietnam and roles that pair Korean with a technical skill such as design or engineering."
      }
    ]
  },
  "nganh-cntt-han-quoc": {
    "title": "Studying computer science in Korea: schools, tuition, jobs",
    "description": "Computer science in Korea: which universities are strong, 2026 tuition, whether classes are in Korean or English, and the job market after graduation.",
    "sections": [
      {
        "paragraphs": [
          "It is worth it if you want to study inside a large **semiconductor, AI and gaming** industry, intern at real companies and possibly stay to work. It is not worth it if you only want a fast, cheap degree: most undergraduate programs teach in Korean, and private tuition matches a year of study in much of Asia."
        ],
        "heading": "Is studying computer science in Korea worth it?"
      },
      {
        "paragraphs": [
          "These four differ in cost and language of instruction. Tuition is the published 2026 rate per semester for a computing major."
        ],
        "heading": "Which universities are strong in computer science?",
        "table": {
          "head": [
            "University",
            "Strength",
            "Tuition per semester",
            "Language"
          ],
          "rows": [
            [
              "SNU",
              "Computer science, AI, systems",
              "Average KRW 6,034,163 per year",
              "Mostly Korean"
            ],
            [
              "KAIST",
              "Research, robotics, semiconductors",
              "Own scholarship package",
              "Many courses in English"
            ],
            [
              "Yonsei University",
              "School of Computing, AI",
              "KRW 6,218,000 first semester",
              "Korean, some English"
            ],
            [
              "POSTECH, UNIST",
              "Engineering, materials, AI",
              "Own scholarship package",
              "Many courses in English"
            ]
          ]
        }
      },
      {
        "paragraphs": [
          "At Yonsei, the School of Computing charges KRW 6,218,000 for the first semester and KRW 6,004,000 after, per the 2026 international fee table. SNU, as a national university, averages KRW 6,034,163 for a whole year, well below the private average.",
          "Nationwide, average tuition in 2026 was **KRW 7.27 million** a year: KRW 8.23 million at private universities and KRW 4.25 million at national ones. Engineering averaged KRW 7.67 million a year, above humanities and sciences but below medicine. These are general student figures; international students usually pay somewhat more."
        ],
        "heading": "What does it actually cost?"
      },
      {
        "paragraphs": [
          "Most undergraduate programs teach in Korean, including at top schools. Science and technology institutes such as KAIST, POSTECH and UNIST run a higher share of English courses, but daily life and internships still need Korean. To study entirely in English at a major university you usually enter a separate international program with higher fees.",
          "The realistic level to keep up by third year is **TOPIK 4**, ideally 5. With only level 3 you will struggle in lectures and team projects even if you were admitted. Many schools provide a year of Korean training before the major, so budget time and money for it."
        ],
        "heading": "Are classes taught in English or Korean?"
      },
      {
        "paragraphs": [
          "Korea has Samsung, SK hynix, Naver, Kakao, LG and a dense layer of startups. Computing students usually intern from third year, and many sign offers before graduating. Technical roles for foreigners use the E-7 professional employment visa, once you hold a degree and a contract.",
          "The biggest barrier is not technical skill but Korean and workplace culture. Interviews, team meetings and internal documents are in Korean at most companies. A real project portfolio, an internship at a Korean firm and TOPIK 5 or above give a clear edge over grades alone."
        ],
        "heading": "What are the job prospects after graduation?"
      }
    ],
    "faq": [
      {
        "q": "Can I study computer science in English?",
        "a": "Yes, but options are narrower and usually cost more. International programs at major universities and many departments at KAIST, POSTECH and UNIST teach in English. Internships and hiring still run in Korean, so English alone will not carry you through."
      },
      {
        "q": "What does four years cost?",
        "a": "A national school like SNU charges about KRW 6 million a year, roughly KRW 24 million over four years. A private school like Yonsei runs about KRW 12 million a year, or KRW 48 million. Housing, food and insurance usually push the real total to 1.5 times tuition."
      },
      {
        "q": "Do I need a computer science degree to work in Korea?",
        "a": "Not strictly, but it helps a lot. Graduates of other fields get in with a portfolio and experience, especially at startups. The E-7 visa does check your degree against the job description, so a matching major makes the paperwork much smoother."
      }
    ]
  },
  "gks-u-ho-so-chi-tiet": {
    "title": "GKS-U 2027: documents, reference letter and deadlines",
    "description": "What the GKS-U 2027 file contains, how long the personal statement and study plan can be, who signs the reference letter and every deadline.",
    "sections": [
      {
        "paragraphs": [
          "There are four parts: the online form, two essays, one reference letter and a set of supporting certificates. Everything goes through the studyinkorea system inside the published window, then you print it, sign it and hand the paper copy to the body that recommended you."
        ],
        "heading": "What does a GKS-U application contain?",
        "table": {
          "head": [
            "Item",
            "Content",
            "Who completes it"
          ],
          "rows": [
            [
              "Form 1 - application",
              "Personal data, schools, up to three choices",
              "You fill it online"
            ],
            [
              "Personal statement",
              "Why Korea and why this field",
              "You write it"
            ],
            [
              "Study plan",
              "Study plan, courses, career goal",
              "You write it"
            ],
            [
              "Letter of recommendation",
              "One letter, the writer states the relationship and assessment",
              "A teacher or principal"
            ],
            [
              "Supporting certificates",
              "Citizenship, family relation, diploma and transcript with apostille",
              "Issuing bodies, you request them"
            ],
            [
              "Self medical assessment",
              "15 questions, answered honestly",
              "You complete it"
            ]
          ]
        }
      },
      {
        "paragraphs": [
          "The official guide caps each essay at **3,000 Korean characters or 5,000 English characters**, spaces included. This is a hard limit in the system with no exceptions. You choose Korean or English, not both.",
          "The personal statement answers who you are and why you want this: background, academic base, why Korea, why the field. The study plan answers what you will study: university, department, courses you want, Korean language plan, plans after graduation. Do not let the two overlap; reviewers read them side by side."
        ],
        "heading": "How many characters do the essays allow?"
      },
      {
        "paragraphs": [
          "General applicants may list **up to three universities**, including at least one **Type B**. R-GKS applicants may list only two Type B schools. If you put a Type A university in the Type B slot, the application is excluded at the document stage, not later at interview.",
          "The valid list sits in the University Information file on the studyinkorea notice page; not every department at a partner university accepts GKS students. Order the choices honestly: dream school first, safe school last, and check whether the department teaches in a language you can handle."
        ],
        "heading": "How should you choose universities and departments?"
      },
      {
        "paragraphs": [
          "The 2027 cycle is closed. The dates below are the actual schedule published by the Korean embassy in the Philippines, which released a week-by-week plan; the embassy in Vietnam usually follows the same frame with a few days of variation."
        ],
        "heading": "What was the GKS-U 2027 timeline?",
        "table": {
          "head": [
            "Stage",
            "Date"
          ],
          "rows": [
            [
              "Guidelines published",
              "September 9, 2026"
            ],
            [
              "Online application",
              "September 15 to 30, 2026, 18:00 KST"
            ],
            [
              "Document screening result",
              "October 8, 2026"
            ],
            [
              "Interview",
              "October 15, 2026"
            ],
            [
              "Successful candidates",
              "October 16, 2026"
            ],
            [
              "Original documents",
              "October 20, 2026"
            ]
          ]
        }
      },
      {
        "paragraphs": [
          "Most rejections come from paperwork, not academic strength. These six mistakes repeat every season."
        ],
        "heading": "Which mistakes get applications rejected?",
        "items": [
          "- Missing apostille or consular confirmation on the diploma and transcript; photocopies do not count.",
          "- A name on the form that differs from the passport, including name order or accents.",
          "- Reporting GPA on the wrong scale; the system accepts only 4.0, 4.3, 4.5, 5.0 or a 100-point scale.",
          "- Creating multiple accounts to resubmit; only one account is recognized and duplicates can be excluded.",
          "- Submitting at the 18:00 KST deadline, when the system is overloaded and nothing can be fixed."
        ]
      }
    ],
    "faq": [
      {
        "q": "Can I still apply for GKS-U 2027?",
        "a": "No, the window closed on September 30, 2026. The next cycle is expected in September 2027 for the 2028 intake and usually keeps the same structure. Meanwhile, build your TOPIK score and apostille your diploma and transcripts instead of waiting for the announcement."
      },
      {
        "q": "Is TOPIK mandatory?",
        "a": "No, but a certificate helps. Applications are scored on academic record, essays, reference letter and study plan. Applicants without TOPIK can still apply and will take a year of Korean if selected, which adds a full year to the timeline before the degree starts."
      },
      {
        "q": "Do I submit the reference letter as an original or a scan?",
        "a": "The first round takes a signed scan uploaded with your file. The original is only needed once you pass document screening and are asked for paper copies. Keep the envelope sealed and signed across the flap by the writer, and do not open it to check."
      }
    ]
  },
  "gks-g-ho-so-chi-tiet": {
    "title": "GKS-G: research proposal, reference letter, embassy interview",
    "description": "Which forms a GKS-G file needs, when a research proposal is required, the single reference letter, and how the embassy interview runs step by step.",
    "sections": [
      {
        "paragraphs": [
          "The packet has ten numbered forms, but only four that you write matter most: the application, personal statement, study plan and reference letter. The rest are certificates, and they must carry an apostille or consular confirmation."
        ],
        "heading": "Which forms does a GKS-G file need?",
        "table": {
          "head": [
            "Form",
            "Content",
            "Required for"
          ],
          "rows": [
            [
              "Form 1",
              "Application with university choice",
              "All applicants"
            ],
            [
              "Form 2",
              "Personal statement",
              "All applicants"
            ],
            [
              "Form 3",
              "Study plan",
              "Master's and doctoral"
            ],
            [
              "Form 4",
              "Research proposal",
              "Research program only"
            ],
            [
              "Form 5",
              "One reference letter",
              "All applicants"
            ],
            [
              "Form 9",
              "Self medical assessment",
              "All applicants"
            ]
          ]
        }
      },
      {
        "paragraphs": [
          "No, unless you apply to the **research program**, which runs six months or a year. Master's and doctoral applicants submit a study plan instead. Many people mix this up and write a long proposal nobody scores while leaving the study plan thin.",
          "A proposal should have six parts: research question, gap in the literature, method and data, month-by-month timeline, expected results, and why this university and supervisor. Name at least one paper by that professor and explain how you would extend it."
        ],
        "heading": "Is a research proposal mandatory?"
      },
      {
        "paragraphs": [
          "GKS-G requires exactly **one letter**, on **Form 5**. The referee's details must be entered in the online system, then the signed or stamped letter is scanned and uploaded. The original is only submitted if you pass document screening.",
          "On the university track, many schools want a sealed envelope with the flap signed across and sent with the paper file. Do not take an open letter from the writer and seal it yourself, because the signature will not line up and the letter can be ruled invalid."
        ],
        "heading": "How is the reference letter submitted?"
      },
      {
        "paragraphs": [
          "Only applicants who pass document screening are invited, usually for 10 to 20 minutes in person at the embassy, with online interviews allowed in some places for good reason. The panel asks why Korea, why this university and field, what you will study, and what you will do after returning home.",
          "Prepare in Korean or English depending on the panel. Good answers carry specifics: a professor's name, a lab, courses, a research plan. Bring originals of your diploma, transcripts and passport, because some embassies check documents on the spot."
        ],
        "heading": "What happens at the embassy interview?"
      },
      {
        "paragraphs": [
          "The 2026 cycle ran from February 12 to 25, Korea time. The 2027 guidelines are expected in February 2027, close to the deadline, so everything must be ready beforehand."
        ],
        "heading": "Dates and milestones",
        "table": {
          "head": [
            "Stage",
            "2026 timing"
          ],
          "rows": [
            [
              "Online application",
              "February 12 to 25, 18:00 KST"
            ],
            [
              "Embassy result",
              "By March 16"
            ],
            [
              "Files reach NIIED",
              "By April 1"
            ],
            [
              "NIIED result",
              "Early May"
            ],
            [
              "University result",
              "By June 5"
            ],
            [
              "Final result",
              "By June 30"
            ]
          ]
        }
      }
    ],
    "faq": [
      {
        "q": "Can I apply through both the embassy and a university?",
        "a": "No. You choose one track, and duplicate applications are excluded at any stage. If you fail the embassy track you may still apply to the university track in the same year, because its schedule runs later for exactly that reason. Check each university's own dates."
      },
      {
        "q": "Is a 2.5 out of 4.0 GPA enough?",
        "a": "No, it falls below the published threshold. GKS-G requires a CGPA of at least 2.64/4.0, 2.80/4.3, 2.91/4.5 or 3.23/5.0, or 80 out of 100, or top 20 percent of your class. Transcripts on another scale need a conversion certified by your school."
      },
      {
        "q": "How much does GKS-G pay each month?",
        "a": "Under the 2026 guidelines the allowance is published yearly: KRW 14.4 million for the Korean language year and KRW 16.56 million for the degree year, roughly KRW 1.2 and 1.38 million a month. Airfare and tuition of up to KRW 5 million per semester come on top."
      }
    ]
  },
  "viet-bai-luan-gks": {
    "title": "GKS essays: personal statement and study plan structure",
    "description": "A paragraph-by-paragraph structure for the GKS personal statement and study plan, the character limits, common mistakes, and a two-week writing plan.",
    "sections": [
      {
        "paragraphs": [
          "The personal statement explains who you are and why you deserve a place: background, academic base, motivation, obstacles you overcame. The study plan explains what you will do over the next two to four years: which courses, what research, what job afterwards. One runs from past to present, the other from present to future.",
          "Reviewers read them back to back, so repeated detail wastes space. If the personal statement already tells the story of teaching yourself to code, the **study plan** only needs to say which courses build on it, not retell it."
        ],
        "heading": "How do the personal statement and study plan differ?"
      },
      {
        "paragraphs": [
          "The five paragraphs below are the skeleton; change the content, not the order."
        ],
        "heading": "How should the personal statement be structured?",
        "items": [
          "- Paragraph 1: a concrete moment that led you to the field, not an opening about the modern world.",
          "- Paragraph 2: academic and work background with numbers or concrete output.",
          "- Paragraph 3: why Korea, why this field, tied to a problem you have actually observed.",
          "- Paragraph 4: a difficulty and how you handled it, showing you can take pressure abroad."
        ]
      },
      {
        "paragraphs": [
          "The study plan has six parts, and following this order saves the reader from guessing."
        ],
        "heading": "How should the study plan be structured?",
        "items": [
          "- A five-year career goal in one sentence, not a vague wish to become an excellent expert.",
          "- Why this university and department: the department name, courses, professor or lab you want.",
          "- Korean language plan: a TOPIK target per year and how you will reach it.",
          "- Academic plan: required courses, electives, internship or project.",
          "- Research or capstone plan, if the program requires one."
        ]
      },
      {
        "paragraphs": [
          "For GKS-U each essay is capped at **3,000 Korean or 5,000 English characters**, spaces included. For GKS-G the limit sits in the form and that year's guidelines, often counted in pages, so read the form before writing rather than counting afterwards.",
          "Do not change fonts, add images or paste tables into the essay. Submit the format the system asks for, name files as instructed, and keep a PDF copy to compare when the system trims text. Spaces and line breaks count too, so do not pad with blank lines."
        ],
        "heading": "What are the limits and formatting rules?"
      },
      {
        "paragraphs": [
          "The worst mistake is copying a sample. Reviewers read hundreds of essays a season and spot a template voice instantly, especially when the achievements do not match the file. The second is a long childhood story that eats half the space without saying anything about the field. The third is naming a university without naming a course or professor, which makes the essay fit any school.",
          "A **two-week plan**: three days outlining and gathering facts, four days drafting, three days having someone who does not know you read it and mark anything unclear, two days revising, two days counting characters and checking format. Do not ask too many readers; the essay turns into a patchwork of voices and loses its character."
        ],
        "heading": "Common mistakes, and a two-week writing plan"
      }
    ],
    "faq": [
      {
        "q": "Should a native speaker edit my essay?",
        "a": "Have them fix grammar, not rewrite it. A good editor keeps your voice and only flags what is unclear. If the final text sounds like someone else, it clashes with the rest of your file, especially the reference letter and transcripts."
      },
      {
        "q": "Will AI-written essays be detected?",
        "a": "There is no guarantee either way, and the risk is not worth it. Reviewers read many essays from the same season and notice shared structure, and the interview probes exactly what you wrote. Using AI for outlines is safer than letting it write the essay."
      },
      {
        "q": "Do I need to translate the essay into Korean?",
        "a": "No. You pick one language and submit in it; a translation earns nothing extra. If your Korean is not solid, writing in English and explaining your language plan in the study plan is more convincing than a Korean essay full of errors."
      }
    ]
  },
  "thu-gioi-thieu-hoc-bong-han": {
    "title": "Reference letters for Korean scholarships: who signs, what to say",
    "description": "Reference letters for GKS and Korean university scholarships: the right signer, a one-page structure, how to submit originals and mistakes that void it.",
    "sections": [
      {
        "paragraphs": [
          "The signer must know you long enough to tell one concrete story. For GKS-U that is a homeroom teacher, a subject teacher or a principal. For GKS-G and graduate scholarships it is your thesis supervisor, department head or direct manager if you have worked.",
          "A senior title does not compensate for a signer who does not know you. A principal's letter full of generalities is weaker than a teacher's letter after two years, with an example about your project work and how you handled a team. When in doubt, choose the person who **knows you**."
        ],
        "heading": "Who should sign the letter?"
      },
      {
        "paragraphs": [
          "The letter runs one page and has six parts. Do not go past two pages; the reader only needs to know how you study and why this scholarship fits you."
        ],
        "heading": "What goes into a good letter?",
        "table": {
          "head": [
            "Part",
            "Content",
            "Length"
          ],
          "rows": [
            [
              "Opening",
              "Who the signer is, how long they have known you, in what role",
              "2-3 sentences"
            ],
            [
              "Academics",
              "Rank, strongest subject, one concrete number",
              "3-4 sentences"
            ],
            [
              "Example",
              "One thing you did and its result, no generalities",
              "4-6 sentences"
            ],
            [
              "Qualities",
              "Independence, persistence, teamwork, tied to that example",
              "2-3 sentences"
            ],
            [
              "Fit",
              "Why you fit this field and scholarship",
              "2-3 sentences"
            ],
            [
              "Closing",
              "A clear recommendation and the signer's contact details",
              "2 sentences"
            ]
          ]
        }
      },
      {
        "paragraphs": [
          "One page, roughly **400 to 600 words**. Short letters are usually stronger because every sentence has to carry information. Avoid lines like this student is dynamic, enthusiastic and eager to learn, because they are true of everyone.",
          "Use numbers instead: third out of 42 students, second prize in the campus programming contest, or 60 pages translated in six weeks. If the signer does not remember the figures, give them a one-page summary of your achievements plus a draft they can rewrite."
        ],
        "heading": "How much is enough?"
      },
      {
        "paragraphs": [
          "For GKS-U and the embassy track of GKS-G, you scan the signed letter, upload it and enter the referee's details. The original is only sent when requested, usually after document screening. Do not take an open letter and seal it yourself.",
          "On the university track and many private scholarships, schools want a sealed envelope with the flap signed across, sometimes sent directly by the writer. The letter needs no **apostille**, but it must carry a handwritten signature and a date. Photocopies and scanned signatures pasted into a Word file are not accepted."
        ],
        "heading": "How do you submit the letter?"
      },
      {
        "paragraphs": [
          "These six mistakes either weaken the letter or make it invalid."
        ],
        "heading": "Which mistakes void the letter?",
        "items": [
          "- A signer who does not know you and signs as a family favour; the interview exposes it immediately.",
          "- You write everything and the signer changes nothing, so the voice matches your essay exactly.",
          "- Generic praise with no example or number.",
          "- Wrong university or scholarship name, or one version sent everywhere unchanged.",
          "- Missing handwritten signature, date, or contact details for verification.",
          "- A blurry, tilted scan that hides the stamp."
        ]
      }
    ],
    "faq": [
      {
        "q": "Can a retired teacher sign?",
        "a": "Yes, as long as they know you and can still be reached. State their former title, former school and a personal email. If the panel cannot verify the letter it loses weight, so ask beforehand whether the signer will answer a confirmation email."
      },
      {
        "q": "Does the letter need to be in Korean?",
        "a": "Not for GKS; English is accepted and more common. If the signer is a Korean professor, Korean reads more naturally. What matters is that the letter matches the language of the rest of your file so the panel reads it smoothly."
      },
      {
        "q": "How early should I ask?",
        "a": "At least three weeks ahead. Teachers usually write at weekends or after class and need time to read your summary sheet. One month is safer, with a single reminder in the final week including the real deadline and the submission link."
      }
    ]
  },
  "hoc-bong-dai-hoc-quoc-gia-seoul": {
    "title": "Seoul National University scholarships: types and requirements",
    "description": "SNU runs four scholarship routes for international students: GKS, GSFS, SPF and Korean language awards. Amounts, GPA rules and how to apply for each.",
    "sections": [
      {
        "heading": "What scholarships does SNU offer international students?",
        "paragraphs": [
          "SNU runs four scholarship routes for foreigners: **GKS** from the Korean government, **GSFS** and **SPF** from the university for graduate study, and awards attached to the Korean language course. Each route has its own requirements and deadline, and none share a single form.",
          "A common misunderstanding is that a scholarship comes automatically with admission. You must tick the scholarship box inside the online application, or be nominated by your department. Applying after results are out usually gets no review."
        ]
      },
      {
        "heading": "How do GSFS and SPF differ?",
        "paragraphs": [
          "**GSFS** (Graduate Scholarship for Excellent Foreign Students) is for new master's and doctoral students from East, Southeast and Central Asia, excluding Chinese and Japanese citizens. It covers full tuition for up to 4 semesters plus 500,000 KRW a month.",
          "**SPF** (SNU President Fellowship) is narrower: it targets university faculty in developing countries who hold no PhD and have just been admitted to an SNU doctoral programme. The package is 6 semesters of tuition, 1.5 to 2 million KRW a month for 3 to 4 years, a round-trip air ticket and health insurance."
        ],
        "table": {
          "head": [
            "Programme",
            "Who it is for",
            "Support",
            "Renewal rule"
          ],
          "rows": [
            [
              "GSFS",
              "New graduate students from East, Southeast and Central Asia",
              "100% tuition for 4 semesters plus 500,000 KRW a month",
              "Cumulative GPA 3.0"
            ],
            [
              "SPF",
              "University faculty from developing countries without a PhD",
              "100% tuition for 6 semesters, 1.5 to 2 million KRW a month, airfare",
              "About 8 places a term, interview required"
            ],
            [
              "GKS undergraduate",
              "International students applying through a Korean embassy",
              "100% tuition for 8 semesters, 1.2 million KRW a month, 1 year of Korean",
              "TOPIK 3 within the first year"
            ]
          ]
        }
      },
      {
        "heading": "GPA and Korean: how hard is it to keep the award?",
        "paragraphs": [
          "GSFS requires a **cumulative GPA of 3.0** at the end of every semester, on Korea's 4.5 scale. Drop below that and the payment stops from the next term. The bar is not high, but many students lose the award in their first semester while working part-time.",
          "For undergraduate GKS, you must reach TOPIK 3 within one year of Korean training, otherwise you cannot enter the degree programme. The deadline usually falls on the same day as the admission application deadline."
        ]
      },
      {
        "heading": "Do you need a separate scholarship application?",
        "paragraphs": [
          "Most programmes have no separate form. You tick the scholarship box in the online admission application, then send supporting documents to the Office of Global Affairs (OGA). SPF alone adds an interview after you are admitted."
        ],
        "items": [
          "- Apply for admission and tick the scholarship box in the same submission.",
          "Prepare transcripts, a TOPIK or IELTS certificate and a department recommendation letter.",
          "- Check the OGA scholarship finder for the departments joining GSFS; the list changes every term.",
          "- Email intlscholarship@snu.ac.kr if you are unsure whether your department is on the list."
        ]
      },
      {
        "heading": "What should you prepare before applying?",
        "paragraphs": [
          "Start with your language certificate. GSFS sets no minimum TOPIK score, but departments compare you with applicants holding TOPIK 6 or IELTS 7.0. If SPF is your target, the prerequisite is a faculty post at a university in your country, so confirm it with your employer."
        ]
      }
    ],
    "faq": [
      {
        "q": "Does an SNU scholarship require TOPIK?",
        "a": "GSFS and SPF set no minimum TOPIK score, but a file with a Korean or English certificate is rated higher. Undergraduate GKS requires TOPIK 3 within the first language year, otherwise you cannot enter the degree programme. Requirements change each term, so check the admissions site again before you apply."
      },
      {
        "q": "Can an undergraduate applying directly get a full SNU scholarship?",
        "a": "Apart from GKS, which you apply for through a Korean embassy, SNU has no full scholarship for undergraduates applying on their own. University money sits mostly at graduate level, through GSFS and SPF, plus small departmental awards. Ask the Office of Global Affairs and read the scholarship page of the department you want."
      },
      {
        "q": "How long does the scholarship decision take?",
        "a": "Results usually come out with the admission results, and the confirmation letter with the exact amount follows a few weeks later. SPF adds an interview, so it takes longer. Do not book flights or sign a housing contract before the official letter, because the amount can differ from what you expected."
      }
    ]
  },
  "hoc-bong-kaist": {
    "title": "KAIST scholarships: full funding, requirements and how to apply",
    "description": "KAIST gives every admitted international student a full scholarship: 8 semesters of tuition plus 350,000 KRW a month. GPA rules and the application route.",
    "sections": [
      {
        "heading": "Is there a separate KAIST scholarship exam?",
        "paragraphs": [
          "There is no separate exam: KAIST grants the award automatically to admitted international students. Tick the **KAIST Scholarship** box in the financial resources section, and you receive full tuition for 8 semesters plus 350,000 KRW a month and health insurance.",
          "The university states that all applications are reviewed equally, with no separate review for applicants asking for money. A KAIST scholarship therefore depends on being admitted."
        ]
      },
      {
        "heading": "What does the undergraduate package cover?",
        "paragraphs": [
          "The package has three parts: tuition, a monthly stipend and insurance. At 350,000 KRW a month it does not cover living costs in Daejeon, so most students still need family support or part-time work within the limits of a D-2 visa.",
          "The renewal rule is mild: after your freshman year you must keep a **GPA above 2.7 on the 4.3 scale**. That is far below the merit scholarships private universities demand, but it is still a common reason students lose the award after a hard foundational course."
        ],
        "table": {
          "head": [
            "Item",
            "Amount",
            "Note"
          ],
          "rows": [
            [
              "Tuition",
              "100% waived for 8 semesters",
              "Starts in the first semester"
            ],
            [
              "Living stipend",
              "350,000 KRW a month",
              "Paid monthly to your account"
            ],
            [
              "Health insurance",
              "Paid by the university",
              "Mandatory for international students"
            ],
            [
              "Renewal rule",
              "GPA above 2.7/4.3 after freshman year",
              "Checked every semester"
            ]
          ]
        }
      },
      {
        "heading": "Graduate level: what are KGPS and KPS?",
        "paragraphs": [
          "At graduate level KAIST says **94% of its international students** hold a university scholarship. The package covers full tuition plus a minimum living stipend, split into two schemes: **KGPS** for master's and doctoral students, **KPS** for doctoral researchers only.",
          "The important detail is that the university does not promise a fixed rate. Its admissions page states that the scholarship rate may vary by student, and that most students reach financial independence through extra income from their lab's research projects."
        ]
      },
      {
        "heading": "What does a year at KAIST cost?",
        "paragraphs": [
          "The table below uses KAIST's published 2023 academic year figures, so you can see the total before any scholarship. Tuition is the bulk of it, with housing and food behind.",
          "With the scholarship, tuition disappears and you only need the living portion, about 11 million KRW a year. Check the number again on the admissions site, since Korean tuition is adjusted each year."
        ],
        "table": {
          "head": [
            "Item",
            "Per year (KRW)",
            "Note"
          ],
          "rows": [
            [
              "Tuition",
              "19,118,000",
              "Published for the 2023 academic year"
            ],
            [
              "On-campus housing",
              "1,400,000",
              "Dormitory room"
            ],
            [
              "Meals",
              "7,000,000",
              "Estimate for one person"
            ],
            [
              "Health insurance",
              "1,726,080",
              "National health insurance"
            ],
            [
              "Total",
              "30,188,787",
              "Tuition included"
            ]
          ]
        }
      },
      {
        "heading": "What should you watch when applying?",
        "paragraphs": [
          "The scholarship has no separate deadline, but the admission application does, and your file is only reviewed once complete. Prepare these items before you open the form."
        ],
        "items": [
          "- Tick the KAIST Scholarship box in the Statement of Financial Resources section; do not leave it blank.",
          "- Prepare transcripts, an English test or TOPIK certificate and recommendation letters as the programme requires.",
          "- Recheck current tuition and stipend figures on the admissions site before budgeting.",
          "- For graduate study, ask your prospective supervisor about paid participation in research projects."
        ]
      }
    ],
    "faq": [
      {
        "q": "Do you need a separate application for a KAIST scholarship?",
        "a": "No. You only tick the KAIST Scholarship box in the financial resources section of the application. If you are admitted, the scholarship arrives with the admission letter, with no interview or second file. The part that matters is the quality of your admission application, not extra financial paperwork."
      },
      {
        "q": "Is 350,000 KRW a month enough to live in Daejeon?",
        "a": "No. Dormitory and campus food cost less than in Seoul, but a student still needs roughly 700,000 to 900,000 KRW a month for housing, food and transport. Most Vietnamese students cover the gap with family money, outside scholarships or part-time work within the hours a D-2 visa allows."
      },
      {
        "q": "Can you get a lost KAIST scholarship back?",
        "a": "The university publishes no appeal route, so treat it as gone for that semester. The practical answer is to keep your GPA above 2.7, avoid stacking heavy courses in one term, and talk to your academic adviser as soon as midterm grades look bad. Department merit awards can fill part of the gap."
      }
    ]
  },
  "hoc-bong-yonsei-korea": {
    "title": "Yonsei and Korea University scholarships: how much TOPIK and GPA cut",
    "description": "Korea University waives 100% of tuition for its top admission group and 50% for the next; Yonsei weighs GPA plus TOPIK 3-4. Reduction tables and renewal rules.",
    "sections": [
      {
        "heading": "How do the two universities cut tuition by TOPIK and GPA?",
        "paragraphs": [
          "Both schools discount tuition for performance, but the mechanics differ. **Korea University** publishes a fixed reduction table at admission: 100% for the top group down to 50%, plus small TOPIK bonuses. **Yonsei** mainly awards full or half freshman scholarships, then reviews students by GPA each term.",
          "So a high TOPIK helps you land in a bigger discount band, but GPA decides how long you keep it. The review happens every semester, not once for four years."
        ]
      },
      {
        "heading": "Korea University's tuition reduction table",
        "paragraphs": [
          "The figures below are for international students admitted through the special track. Awards are automatic except for three that need a separate application: Challenge A, Challenge B and Bright Futures A."
        ],
        "table": {
          "head": [
            "Scholarship",
            "Requirement",
            "Reduction",
            "Duration"
          ],
          "rows": [
            [
              "Anam Global",
              "Highest admission score in each track",
              "100% of tuition",
              "8 terms"
            ],
            [
              "KU STEM",
              "Outstanding students in STEM fields",
              "100% of tuition",
              "4 terms"
            ],
            [
              "Global Leader B",
              "Strong admission results",
              "50% of tuition",
              "4 terms"
            ],
            [
              "Challenge C",
              "TOPIK 5 or 6 before enrolment",
              "300,000 or 500,000 KRW",
              "1 semester"
            ],
            [
              "Excellence A",
              "High GPA while enrolled",
              "100% of tuition",
              "Per semester"
            ],
            [
              "High Achievers",
              "High GPA over the last 2 semesters",
              "50% of tuition",
              "Per semester"
            ]
          ]
        }
      },
      {
        "heading": "How does TOPIK change the discount?",
        "paragraphs": [
          "TOPIK works in two directions. Before enrolment, **Challenge C** pays 500,000 KRW for TOPIK 6 and 300,000 KRW for TOPIK 5, but for one semester only. Once enrolled, **Challenge B** pays 300,000 KRW if you reach TOPIK 6, meaning the university pays you to keep studying Korean.",
          "For the large awards, TOPIK is not a requirement but a competitive edge when applicants are ranked. An applicant with TOPIK 5 and average high school grades often loses to one with TOPIK 3 and a stronger transcript, because the review reads the whole file rather than filtering on certificates."
        ]
      },
      {
        "heading": "Where does Yonsei differ from Korea University?",
        "paragraphs": [
          "Yonsei does not publish a university-wide table tied to TOPIK levels. At Global Leaders College, the freshman award is full or half tuition, while the need-based award requires GPA 2.5, at least 12 credits and **TOPIK 3 in the first two years, TOPIK 4 from year three**. The merit award goes to the top 15 to 20% of a group.",
          "In short, Yonsei uses TOPIK as a gate for financial aid, while Korea University uses it as a bonus on top. If your Korean is still weak, KU is easier to predict because the discount is fixed by your admission ranking."
        ],
        "items": [
          "- Check your college: Yonsei runs English-taught UIC and Korean-taught GLC with separate tables.",
          "- Keep at least 12 credits a semester, below which many awards stop.",
          "- Ask the international office before holding two scholarships at once."
        ]
      },
      {
        "heading": "What about graduate study?",
        "paragraphs": [
          "Korea University splits graduate awards into two types. Type A needs a **GPA of 4.0/4.5** at your previous school plus TOEFL iBT 90, IELTS 7.0 or TOPIK 6, and a departmental nomination. Type B drops to GPA 3.5/4.5 with TOEFL 82, IELTS 6.0 or TOPIK 4.",
          "Yonsei runs a companion award for international graduate students: 2 million KRW a semester for master's, 3 million for doctoral, up to 4 or 6 semesters. Students already holding a full tuition waiver from the graduate school cannot take both."
        ]
      }
    ],
    "faq": [
      {
        "q": "What GPA keeps a Korea University scholarship?",
        "a": "The renewal bar is 3.5 for Anam Global, KU STEM, Global Leader A and KU Together; the rest, including KU Global Friends, Global Leader B and Bright Futures B and C, need 3.0. These are cumulative GPAs on Korea's 4.5 scale, reviewed each semester. Miss one term and the award stops for that term with no probation."
      },
      {
        "q": "Can TOPIK 4 get a Yonsei scholarship?",
        "a": "Yes, mostly as a need-based award. At Global Leaders College, third and fourth year students need TOPIK 4 to qualify for financial aid, together with GPA 2.5 and at least 12 credits. The amount depends on your financial documents and an interview with your adviser, so there is no fixed figure."
      },
      {
        "q": "Can a KU scholarship be combined with GKS?",
        "a": "Usually not. GKS already pays full tuition and a living allowance, so the university will not add a tuition waiver for the same period. Small items such as the TOPIK bonus may still be reviewed, but ask the international office in writing before accepting, so nothing is clawed back later."
      }
    ]
  },
  "hoc-bong-hyundai-lg-sk": {
    "title": "Korean corporate scholarships: what Hyundai, LG, SK and Samsung offer",
    "description": "Hyundai and SK fund Vietnamese graduate students; LG and Samsung mostly support Korean students. What each conglomerate pays and who can actually apply.",
    "sections": [
      {
        "heading": "Do Korean corporate scholarships accept Vietnamese students?",
        "paragraphs": [
          "Yes, but places are few and not every conglomerate opens them. The two clearest doors today are the **Hyundai Motor Chung Mong-Koo Foundation** for graduate researchers and the **SK Global Scholarship** for master's students in semiconductors or AI. Vietnam is on the eligible list for both.",
          "LG and Samsung, by contrast, put their money into Korean students and domestic education projects. If you are hunting a full Samsung scholarship for an undergraduate degree, you will almost certainly find no programme open to foreigners."
        ]
      },
      {
        "heading": "Quick comparison of the four groups",
        "paragraphs": [
          "The table summarises the scope and published support. The notes column matters most, because it tells you whether you can actually apply."
        ],
        "table": {
          "head": [
            "Group or foundation",
            "Who it is for",
            "Support",
            "Note"
          ],
          "rows": [
            [
              "Hyundai Chung Mong-Koo",
              "Graduate students from 15 countries, Vietnam included",
              "Per the foundation's programme",
              "Cannot hold a government scholarship at the same time"
            ],
            [
              "SK (through Korea University)",
              "Master's in semiconductors or AI, IT",
              "Tuition of 7,392,000 KRW a semester for 4 semesters",
              "Vietnam is on the list"
            ],
            [
              "LG Yonam",
              "Korean students, cultural projects",
              "Scholarships, school concerts, overseas training",
              "No published places for international students"
            ],
            [
              "Samsung Dream",
              "Korean school students",
              "Scholarships and mentoring",
              "No degree programme for foreigners yet"
            ]
          ]
        }
      },
      {
        "heading": "Hyundai Chung Mong-Koo: the widest door for Vietnamese",
        "paragraphs": [
          "The foundation aims to train 1,000 talents over 2026 to 2030 across five fields. One field is reserved for foreigners studying Korean language and Korean studies, another for classical music and ballet talent.",
          "Its global scholarship reviews new graduate students from 15 countries including Vietnam, and bars holders of a government scholarship. That condition is often missed: applicants already on **GKS** are not eligible."
        ]
      },
      {
        "heading": "SK Global: a scholarship tied to semiconductors",
        "paragraphs": [
          "**SK Global Scholarship** runs through Korea University and admits only master's students in semiconductors or AI, IT. The package pays tuition of 7,392,000 KRW a semester for 4 semesters, an entrance fee of 1,142,000 KRW, a living allowance of 1.5 million KRW a month for 2 years, up to 3 million KRW in airfare and insurance.",
          "An optional Korean language course runs before enrolment, with the university charging the part above 1 million KRW. It is one of the few corporate awards that nearly covers living costs in Seoul, but it opens to a few dozen countries and one narrow field."
        ]
      },
      {
        "heading": "Why are LG and Samsung hard for international students?",
        "paragraphs": [
          "The LG Yonam Foundation was set up in 1969 and works on scholarships, school concerts, overseas training for staff, and runs the LG Arts Center and the Sangnam Library. Its site publishes no programme for international students in Korea.",
          "Samsung Dream Scholarship Foundation focuses on Korean school and university students in financial need, plus grants to education organisations. To find any place open to foreigners, check each university's admissions page, because the group usually moves money through the school rather than taking applications directly."
        ]
      }
    ],
    "faq": [
      {
        "q": "Does the Hyundai Chung Mong-Koo scholarship require you to return home?",
        "a": "The foundation's site states no return-home obligation, but the programme includes community activity, mentoring and an alumni network, so read the commitment letter carefully once selected. One condition is certain: you cannot hold a government scholarship at the same time."
      },
      {
        "q": "Can undergraduates apply for SK Global?",
        "a": "No. SK Global is only for master's students at Korea University, in semiconductors or AI and IT. If you are still an undergraduate, the practical route is a university award such as Anam Global or KU STEM, then apply to SK Global when you start a master's."
      },
      {
        "q": "Should you apply to several corporate scholarships at once?",
        "a": "Yes, but read the overlap rules. Most foundations require that you hold no other scholarship, and some claw money back if they find out later. State clearly in your file which awards you currently hold, so you are not removed at the verification stage."
      }
    ]
  },
  "hoc-bong-nganh-it-han-quoc": {
    "title": "IT and engineering scholarships in Korea: government and corporate",
    "description": "Studying IT or engineering in Korea draws on three sources: GKS government funding, full university scholarships such as KAIST, and corporate awards such as SK.",
    "sections": [
      {
        "heading": "What funding exists for IT and engineering students in Korea?",
        "paragraphs": [
          "Three sources dominate. **GKS** from the government pays tuition and a living allowance across all fields, with engineering favoured in review. Strong technical universities such as **KAIST** grant near-automatic full scholarships to international students. Companies such as **SK** fund students through one specific university, tied to semiconductors or AI.",
          "Apply in order of certainty: university awards first, because you learn the result with your admission letter. GKS goes through an embassy from September and competes by province, while corporate awards open a few dozen places a year."
        ]
      },
      {
        "heading": "Comparing the three sources",
        "paragraphs": [
          "The figures come from university admissions pages and programme scholarship pages. Tuition and stipends shift year to year, so recheck before you budget."
        ],
        "table": {
          "head": [
            "Source",
            "Programme",
            "Support",
            "Main requirement"
          ],
          "rows": [
            [
              "Government",
              "GKS through an embassy",
              "100% tuition for 8 terms, 1.2 million KRW a month",
              "TOPIK 3 in the first year"
            ],
            [
              "University",
              "KAIST Scholarship, undergraduate",
              "100% tuition for 8 terms, 350,000 KRW a month",
              "GPA 2.7/4.3 after freshman year"
            ],
            [
              "University",
              "KAIST graduate, KGPS and KPS",
              "Full tuition plus living stipend",
              "94% of international students receive it"
            ],
            [
              "Corporate",
              "SK Global at Korea University",
              "7,392,000 KRW a term, 1.5 million KRW a month",
              "Master's in semiconductors or AI"
            ]
          ]
        }
      },
      {
        "heading": "GKS: the biggest pot and the toughest race",
        "paragraphs": [
          "Undergraduate GKS covers full tuition for 8 semesters, 1.2 million KRW a month, a round-trip air ticket and one year of Korean training. It is the only one of the three that funds living costs in Seoul without a part-time job.",
          "In exchange you must reach **TOPIK 3 within one year** of language study, or you cannot enter the degree programme. Engineering has no separate quota, but files with an olympiad medal or a hardware project tend to score higher."
        ]
      },
      {
        "heading": "Technical universities pay almost everyone",
        "paragraphs": [
          "KAIST says **94% of its international graduate students** hold a university scholarship covering tuition and a minimum stipend. At undergraduate level the package is full tuition for 8 semesters plus 350,000 KRW a month and health insurance.",
          "KAIST tuition runs 19,118,000 KRW a year on the published 2023 figures, so the scholarship removes the largest line. What remains is living cost, which graduate students usually cover with income from their lab's projects."
        ]
      },
      {
        "heading": "Corporate awards: few places, narrow field",
        "paragraphs": [
          "SK Global Scholarship runs through Korea University and admits only master's students in semiconductors or AI, IT, paying 7,392,000 KRW a semester for 4 semesters and 1.5 million KRW a month for 2 years. Vietnam is among the 11 Southeast Asian countries eligible.",
          "With so few places, prepare around one clear specialisation instead of applying everywhere. One concrete project outweighs a stack of certificates."
        ],
        "items": [
          "- Pick a narrow track such as semiconductors, circuits or machine learning and show it with a concrete project.",
          "- Ask a prospective supervisor about lab scholarship money before you apply.",
          "- Read the no-double-funding clause: GKS and corporate awards usually exclude each other.",
          "- Recheck tuition and stipend figures on the admissions site before costing the year."
        ]
      }
    ],
    "faq": [
      {
        "q": "Do you need a high TOPIK to study IT in Korea?",
        "a": "Not for English-taught programmes, but TOPIK 3 is the common threshold for scholarships and for working after graduation. Undergraduate GKS requires TOPIK 3 within the first language year, while English-taught master's programmes usually ask for IELTS 6.5 or TOEFL iBT 83 instead."
      },
      {
        "q": "Are there scholarships only for engineering students?",
        "a": "Yes. KU STEM at Korea University waives 100% of tuition for 4 semesters for outstanding STEM students, and KOSAF runs a separate award for high-performing science and engineering students. Government and university awards such as KAIST cover all fields, but technical files tend to score higher in review."
      },
      {
        "q": "Which university makes a master's scholarship easiest?",
        "a": "KAIST is the most predictable, since the award is near automatic and needs no separate form. Korea University is attractive if you target semiconductors or AI because of SK Global, but that is a few dozen places a year. Compare living costs too: Daejeon housing runs roughly 20 to 30% cheaper than Seoul."
      }
    ]
  },
  "hoc-bong-tien-si-han-quoc": {
    "title": "PhD scholarships in Korea: BK21, university awards and assistantships",
    "description": "Doctoral students in Korea are funded through three channels: BK21, a full university award such as SPF or KPS, and teaching or research assistantships.",
    "sections": [
      {
        "heading": "What funding do PhD students in Korea receive?",
        "paragraphs": [
          "Money for doctoral researchers comes from three channels: **BK21** government funding paid through the research group, a full university award such as SPF or KPS, and wages from teaching or project work. Only the three combined usually cover living costs, and rarely does one alone.",
          "Unlike undergraduate study, PhD funding depends more on your supervisor than on the university. In the same school, a BK21 group pays 1.6 million KRW a month while a group outside the programme pays irregular project money."
        ]
      },
      {
        "heading": "What are the current amounts?",
        "paragraphs": [
          "The table uses figures published on the BK21 page of a national university, plus full-award amounts. BK21 rates differ between groups, so treat these as reference points, not promises."
        ],
        "table": {
          "head": [
            "Source",
            "Support",
            "Note"
          ],
          "rows": [
            [
              "BK21, master's student",
              "1,000,000 KRW a month",
              "Inside a selected group"
            ],
            [
              "BK21, doctoral researcher",
              "1,600,000 KRW a month",
              "Highest of the three tiers"
            ],
            [
              "BK21, PhD candidate past coursework",
              "1,300,000 KRW a month",
              "Dissertation stage"
            ],
            [
              "University award, SPF or KPS",
              "Full tuition plus living stipend",
              "Competitive, usually interviewed"
            ],
            [
              "Teaching assistant in a BK21 group",
              "400,000 KRW a month",
              "About 25 hours a month"
            ]
          ]
        }
      },
      {
        "heading": "What is BK21 and why does the group matter?",
        "paragraphs": [
          "BK21 is a government programme that funds strong research groups. Its fourth phase covers 68 universities and 579 groups with a budget of about 526 billion KRW, split between future-talent and innovation groups.",
          "The money flows to the group, not to you. So the first question when choosing a lab is whether the group belongs to BK21 and what it pays international researchers. Some universities also hold BK SRS places that waive first-semester tuition for 10 new international graduate students inside a group."
        ]
      },
      {
        "heading": "Full university awards: SPF and KPS",
        "paragraphs": [
          "**SPF** at SNU targets university faculty in developing countries who hold no PhD, with about 8 places a semester. The package is 6 semesters of tuition, 1.5 to 2 million KRW a month for 3 to 4 years, airfare and health insurance.",
          "KAIST goes the other way: **94% of its international graduate students** hold a university award covering tuition and a minimum stipend, split into KGPS and KPS for doctoral researchers. Annual tuition there is 19,118,000 KRW, so the waiver is the largest single line."
        ]
      },
      {
        "heading": "Assistantships and how to choose a lab",
        "paragraphs": [
          "Teaching and research money does not arrive on its own; you negotiate it with your supervisor. Ask in writing before you accept an offer."
        ],
        "items": [
          "- Ask for the monthly amount, the hours, and whether it is renewed each semester.",
          "- Check whether the group belongs to BK21, since the gap between yes and no can double your income.",
          "- Ask what share of international students finish on time; that says more than a ranking table.",
          "- Read the repayment clause if you leave the programme early."
        ]
      }
    ],
    "faq": [
      {
        "q": "Can you live on a PhD scholarship in Korea?",
        "a": "Usually yes if you are inside a BK21 group or hold a full university award. 1.6 million KRW a month plus about 400,000 KRW in teaching money is livable in Daejeon, tighter in Seoul. If you only have irregular project money, keep six months of expenses in reserve."
      },
      {
        "q": "Do you need a master's before a PhD scholarship?",
        "a": "Most doctoral programmes require a master's, but some admit integrated master's-to-PhD students straight after a bachelor's. BK21 groups count integrated students in their quota and pay them like researchers, so ask your supervisor about that route if you want to shorten the timeline."
      },
      {
        "q": "Is SPF open to Vietnamese applicants?",
        "a": "Yes, provided you are faculty at a major Vietnamese university and do not hold a PhD. That condition rules out most independent applicants, because the programme aims to train teaching staff for developing countries. If you have just finished a master's, target a university award or BK21 instead."
      }
    ]
  },
  "hoc-bong-ngan-han-trai-he": {
    "title": "Short-term, summer and Korean language scholarships in Korea",
    "description": "Yonsei's summer school cuts 1M KRW of tuition plus 900,000 KRW of housing, and SNU's Korean course can waive a full level. Who qualifies, what to prepare.",
    "sections": [
      {
        "heading": "Are short-term and summer scholarships worth applying for?",
        "paragraphs": [
          "Worth applying, but understand what they are. Short-term awards almost always discount the course fee only, they pay no living allowance and will not cover your stay. The value is the classroom experience, a professor's reference letter and a test of fit.",
          "For Korean language courses the money is more practical: waiving one level saves several million KRW. The **TOPIK** score you earn also carries into a longer degree application."
        ]
      },
      {
        "heading": "Which programmes currently offer awards?",
        "paragraphs": [
          "The table covers four routes popular with Vietnamese students, based on each school's official page. Amounts shift by term, so reread the conditions before applying."
        ],
        "table": {
          "head": [
            "Programme",
            "Support",
            "Main condition"
          ],
          "rows": [
            [
              "Yonsei summer school, Kim Suk-Hi award",
              "1,000,000 KRW tuition and 900,000 KRW housing",
              "Take 2 or 3 courses, document family income"
            ],
            [
              "SNU Korean language course",
              "100% of the next level's tuition",
              "Five consecutive levels with perfect attendance or honours"
            ],
            [
              "Hongik Korean language course",
              "30% of tuition and housing",
              "Complete 2 semesters with a grade of 4 or higher"
            ],
            [
              "GKS, Korean language year",
              "Tuition and living allowance",
              "Admitted to GKS, TOPIK 3 within the first year"
            ]
          ]
        }
      },
      {
        "heading": "Yonsei summer school: who is reviewed?",
        "paragraphs": [
          "The **Kim Suk-Hi** award at Yonsei's summer school is for fee-paying students, meaning those who apply directly rather than exchange students whose home university pays. You must enrol in 2 or 3 courses that term to qualify.",
          "The file needs your parents' income tax statement, an essay explaining why you need support and a professor's reference letter. The total award cannot exceed your tuition, and results go by email only to selected students."
        ]
      },
      {
        "heading": "Korean language courses: the easiest place to win something",
        "paragraphs": [
          "SNU's Korean Language Education Institute awards **100%** of the next level's tuition to students who complete five consecutive levels with perfect attendance or honours. Students with high grades and a teacher's recommendation can also receive 300,000 KRW.",
          "Hongik cuts 30% of tuition and housing for students who finish at least 2 semesters at its language institute with a grade of 4 or above. The rate is small, but language tuition is already far below degree tuition, so the real cost drops noticeably."
        ]
      },
      {
        "heading": "What should you prepare before enrolling?",
        "paragraphs": [
          "Three things decide whether you can actually use the award. All of them happen before you pay."
        ],
        "items": [
          "- Check the **visa** type: a long Korean course needs D-4, short summer programmes often run visa-free.",
          "- Read the refund policy, since awards are announced after you have paid tuition.",
          "- Submit the scholarship file by the course deadline instead of waiting for an admission result.",
          "- Keep receipts and confirmation letters for the reimbursement claim."
        ]
      }
    ],
    "faq": [
      {
        "q": "Do summer scholarships pay for flights?",
        "a": "No. Yonsei's summer award covers tuition and housing only, capped at the tuition you paid. Flights, food and personal spending are yours. Work out the total cost of the trip before applying rather than looking at the scholarship headline number alone."
      },
      {
        "q": "Can you get a language course scholarship without TOPIK?",
        "a": "Yes, because most language course awards judge your classroom results rather than an entry certificate. SNU looks at five consecutive levels with perfect attendance or honours, Hongik at an average grade of 4 or above after 2 semesters. You still need TOPIK if you want the score for a degree application."
      },
      {
        "q": "Does a summer programme improve your long-term scholarship odds?",
        "a": "It helps, but it is not a shortcut. A summer term gives you a reference letter, contact with professors and a sense of fit, all of which long-term applications value. Degree scholarships still weigh transcripts and certificates, so do not trade a regular semester at home for a summer programme."
      }
    ]
  },
  "hoc-bong-nghe-thuat-han-quoc": {
    "title": "Art, design and music scholarships in Korea",
    "description": "K-Arts charges 4.8 million KRW a year and 61% of its students hold an award; Hongik waives all tuition at GPA 4.0; AMA+ funds foreigners in full.",
    "sections": [
      {
        "heading": "Are art scholarships in Korea easier than other fields?",
        "paragraphs": [
          "Art study in Korea is easier on tuition than on entry. A public school such as **K-Arts** keeps tuition at 4.8 million KRW a year, frozen for 18 years, so the gap to fill is small. In exchange you face a practical exam and a portfolio review where competition is far stiffer than in academic majors.",
          "For foreigners, the clearest routes are **AMA+** at K-Arts, a full government-funded award, and the GPA-based tuition table at **Hongik**, the country's leading design and fine arts school. Both read the portfolio first."
        ]
      },
      {
        "heading": "Comparing the main funding sources",
        "paragraphs": [
          "Figures come from K-Arts' finance page and Hongik's scholarship page. They apply to international students unless noted otherwise."
        ],
        "table": {
          "head": [
            "School or programme",
            "Support",
            "Condition"
          ],
          "rows": [
            [
              "K-Arts, general awards",
              "61% of students hold one, average 1,439,452 KRW",
              "Merit, need or talent"
            ],
            [
              "AMA+ at K-Arts",
              "Full funding, 800,000 KRW a month, airfare",
              "Foreign nationals, arts file reviewed"
            ],
            [
              "Hongik, GPA award",
              "100% of tuition at GPA 4.0",
              "At least 12 credits the previous term"
            ],
            [
              "Hongik, Korean award",
              "50 to 70% of tuition and housing",
              "TOPIK 4, 5 or 6 at enrolment"
            ],
            [
              "Hyundai Chung Mong-Koo",
              "Per the foundation's programme",
              "Classical music and ballet talent"
            ]
          ]
        }
      },
      {
        "heading": "What is AMA+ and what does it pay?",
        "paragraphs": [
          "AMA+ (Art Major Asian plus) is K-Arts' full scholarship for Asian art students. The package includes a round-trip air ticket, 800,000 KRW a month, full tuition, 200,000 KRW on arrival and up to 1 million KRW for the graduation thesis.",
          "It also pays 100,000 KRW a month for Korean proficiency in the first year, national health insurance and 6 months of intensive Korean before enrolment. Applications follow the guideline published each April."
        ]
      },
      {
        "heading": "How does Hongik cut tuition by GPA and TOPIK?",
        "paragraphs": [
          "Hongik bands the discount by previous semester GPA: 4.0 or above waives all tuition, 3.5 to below 4.0 gives 80%, 3.0 to below 3.5 gives 60%, 2.5 to below 3.0 gives 40%, and 2.0 to below 2.5 pays 1.2 million KRW. Students need at least 12 credits in that term.",
          "For Korean, freshmen with TOPIK 4 get 50% off tuition and housing, TOPIK 5 gets 60% and TOPIK 6 gets 70%, but for one semester on the Seoul campus. Architecture and fine arts majors need TOPIK 5 or above for the language award."
        ]
      },
      {
        "heading": "What should an arts application include?",
        "paragraphs": [
          "The biggest difference from an academic application is the portfolio and the practical exam. Do these four things before opening the form."
        ],
        "items": [
          "- Build a portfolio of 10 to 15 works to the department's spec, not rushed phone photos.",
          "- Target TOPIK 4, and TOPIK 5 for fine arts and architecture so the language award applies.",
          "- Rehearse the practical exam with last year's sample brief, since the time allowed is short.",
          "- Recheck tuition and deadlines on the admissions page before you budget."
        ]
      }
    ],
    "faq": [
      {
        "q": "Is art school tuition higher than other majors in Korea?",
        "a": "Public schools such as K-Arts are far cheaper at 4.8 million KRW a year, against an average of 7.1 million at private universities. Famous private design schools such as Hongik cost more, which is why the GPA-based award decides what you actually pay."
      },
      {
        "q": "Does AMA+ require exhibition experience?",
        "a": "The guideline focuses on your arts file and potential rather than demanding a solo show. Works shown in exhibitions or prize wins still help against applicants of similar level. Read the admissions guideline for the year you apply to see the exact wording."
      },
      {
        "q": "Can you study art without TOPIK?",
        "a": "Yes, because AMA+ includes 6 months of intensive Korean before enrolment and many graduate programmes teach in English. Undergraduate arts degrees taught in Korean effectively need TOPIK 3 or above, and Hongik's language award only starts at TOPIK 4. Check the department page before assuming English is enough."
      }
    ]
  },
  "hoc-bong-tieng-han-mien-phi": {
    "title": "Free Korean study: Sejong, KIIP and language scholarships",
    "description": "Three routes to learn Korean at almost no tuition: Sejong classes, KIIP in Korea, and university language scholarships. Who qualifies and how to apply.",
    "sections": [
      {
        "heading": "Where can you study Korean for free?",
        "paragraphs": [
          "There are three main routes. **Sejong classes** (세종학당 Sejong Hakdang) are government-funded, cheap and also run online. **KIIP** (사회통합프로그램) is run by Korea's Ministry of Justice for legal residents and covers 415 hours of Korean. **Language scholarships** at universities vary by school and usually depend on your TOPIK score.",
          "All three still leave you paying for books and travel, and you still need TOPIK if you want a certificate for study or work. No route issues a proficiency certificate that replaces TOPIK."
        ],
        "table": {
          "head": [
            "Route",
            "Who can join",
            "Real cost"
          ],
          "rows": [
            [
              "Sejong (세종학당)",
              "Anyone, no Korean residence needed",
              "Low fee, online classes open"
            ],
            [
              "KIIP (사회통합프로그램)",
              "Legal residents registered in Korea",
              "Low, set by each centre"
            ],
            [
              "University language scholarship",
              "Applicants admitted by the school",
              "Reduced or waived language tuition"
            ]
          ]
        }
      },
      {
        "heading": "Sejong: cheap classes in Vietnam and online",
        "paragraphs": [
          "Sejong is a network of Korean classes funded by the Korean government through the King Sejong Institute Foundation, hosted at universities and cultural centres in many countries, Vietnam included. Fees are usually lower than private academies, but not always zero. You take a placement test before joining a class.",
          "The online side is open to anyone: **Online Sejong** (iksi.or.kr) runs enrolment each term, while **Nuri Sejong** (nuri.iksi.or.kr) offers textbooks, practice sets and a free level test. Start there if no class is near you."
        ]
      },
      {
        "heading": "KIIP: 415 hours of Korean in Korea",
        "paragraphs": [
          "KIIP is run by the Ministry of Justice for foreign residents. It covers Korean language and culture levels 0 to 4 totalling **415 hours**, plus a fifth level on understanding Korean society of about 70 hours.",
          "Completing KIIP counts toward the F-5 permanent residence application, the Korean language score in the F-2 points system, and some universities accept the certificate in place of a language requirement. Fees are low but not zero, and each centre sets its own rate. Register and find a centre on socinet.go.kr."
        ]
      },
      {
        "heading": "University language scholarships",
        "paragraphs": [
          "Many Korean universities run their own Korean language institute and use TOPIK scores to discount tuition for both the language course and the first year of a degree. The discount and the conditions differ by school, and some only apply if you pay for the full course up front.",
          "To check quickly, open the international office page, find the scholarship section for new students, and read the TOPIK requirement and deadline. Do not rely on group posts, because rates change each term."
        ]
      },
      {
        "heading": "A 12-month plan with no tuition",
        "paragraphs": [
          "The plan below assumes you can self-study one to two hours a day and pay only for books, travel and exam fees."
        ],
        "items": [
          "- Months 1-2: learn the alphabet and pronunciation with the free material on Nuri Sejong.",
          "- Months 3-5: join the nearest Sejong class, or an online class if there is no local one.",
          "- Month 6: take TOPIK I and aim for level 2, using the practice tests on topik.go.kr.",
          "- Months 7-10: move to TOPIK II and aim for level 3 while shortlisting three to five universities.",
          "- Months 11-12: submit scholarship applications and keep one low-tuition backup plan."
        ]
      }
    ],
    "faq": [
      {
        "q": "Do free online courses give a certificate?",
        "a": "Online Sejong issues a course completion certificate, but it does not replace TOPIK. The proficiency certificate used for study, visas and jobs is still TOPIK, run by NIIED. KIIP issues a completion certificate per level, which is used in residence applications."
      },
      {
        "q": "Can someone living in Vietnam take KIIP?",
        "a": "No. KIIP requires you to be registered and legally resident in Korea and to attend a designated centre. In Vietnam the equivalent routes are Sejong classes, a university Korean course, or the foundation's online classes."
      },
      {
        "q": "Can you get a language scholarship without TOPIK?",
        "a": "Yes, but rarely. Most university scholarships require TOPIK level 3 or higher, and a few foundations accept applicants without TOPIK if the essay and study plan are strong. Take a mock test first to see where you stand."
      }
    ]
  },
  "hoc-bong-sau-dai-hoc-my-thac-si": {
    "title": "Master's scholarships: Korea, Japan, Taiwan or Europe?",
    "description": "Comparing master's scholarships for Vietnamese students: Korea's GKS-G, Japan's MEXT, Taiwan's MOE award and Erasmus Mundus in Europe. Money, terms and timing.",
    "sections": [
      {
        "heading": "Where should you do a master's?",
        "paragraphs": [
          "There is no single answer. **Korea** is strong on full funding and engineering; Japan pays a high monthly stipend; Taiwan has lower requirements and is close to Vietnam; Europe pays a stipend but competition is per programme. Choose by the language you can actually study in, not by rankings.",
          "The real cost of a master's is tuition, housing and insurance. A full scholarship covers all three; a partial one usually covers tuition only and leaves the rest to you."
        ],
        "table": {
          "head": [
            "Destination",
            "Tuition",
            "Monthly stipend",
            "What to know"
          ],
          "rows": [
            [
              "Korea (GKS-G)",
              "Fully covered",
              "Monthly allowance",
              "2,000 graduate places for 2026"
            ],
            [
              "Japan (MEXT)",
              "Fully covered",
              "JPY 143,000-145,000",
              "Written test and interview at the embassy"
            ],
            [
              "Taiwan (MOE)",
              "Capped support",
              "Monthly allowance",
              "Apply through Taiwan's representative office"
            ],
            [
              "Europe (Erasmus Mundus)",
              "Participation costs covered",
              "Living allowance",
              "Deadlines October to January"
            ]
          ]
        }
      },
      {
        "heading": "Korea: what does GKS-G give?",
        "paragraphs": [
          "**GKS-G** plans to take 2,000 graduate students in 2026 through two routes: a Korean embassy in your country, or a direct application to a designated university. The award covers tuition, a monthly allowance, airfare and insurance.",
          "The embassy route competes country by country; the university route depends on each school's quota and department. You need a study plan, letters of recommendation and a language certificate, and TOPIK level 3 or above is a clear advantage."
        ]
      },
      {
        "heading": "Japan: how much does MEXT pay?",
        "paragraphs": [
          "The **MEXT** scholarship pays JPY 143,000 to 145,000 a month for research and master's students, waives tuition and covers a return airfare. The undergraduate rate is lower, around JPY 117,000 a month.",
          "You apply through the Japanese embassy, with a written test and an interview, or through a university that holds a quota. Japanese requirements depend on the field, and English-taught programmes still ask for an English certificate."
        ]
      },
      {
        "heading": "How are Taiwan and Europe different?",
        "paragraphs": [
          "Taiwan's Ministry of Education scholarship pays a monthly allowance and supports tuition, applied for through Taiwan's representative office in Vietnam. The paperwork is lighter than GKS, but tuition support is capped, so budget for the gap.",
          "Erasmus Mundus is an EU joint master's delivered by several universities: the scholarship covers participation costs, travel, visa and a living allowance. Applications usually run from October to January for the next academic year, last one to two years, and are taught in English."
        ]
      },
      {
        "heading": "Which one fits your profile?",
        "paragraphs": [
          "Weigh four things before applying: the language you are strong in, the length of the degree, whether you can stay and work afterwards, and the money left after living costs."
        ],
        "items": [
          "- Strong English and want one to two years across several countries: Erasmus Mundus.",
          "- Want to stay near Vietnam with low costs and light paperwork: Taiwan.",
          "- Want to work there after graduating: Korea or Japan, but budget for visas and local language.",
          "- Need zero tuition and a specific lab: GKS-G through the university route."
        ]
      }
    ],
    "faq": [
      {
        "q": "Which scholarship is easiest to win?",
        "a": "None is easy. Taiwan and some European programmes have lighter paperwork but few places. GKS-G offers more places but competition runs by country and by university, so pick the route that fits your file instead of applying everywhere."
      },
      {
        "q": "Do I need the local language?",
        "a": "Not for English-taught programmes, but without the local language it is harder to find work after graduation. Many MEXT and GKS programmes include language training in the first year, so build that time into your plan."
      },
      {
        "q": "Can I apply for several scholarships at once?",
        "a": "Yes, but read the exclusion rules. Full scholarships usually cannot be combined, and some programmes require you to confirm you hold no other funding. Running one full scholarship and one university award in parallel is the safe pattern."
      }
    ]
  },
  "sai-lam-khi-san-hoc-bong-han": {
    "title": "7 mistakes when hunting Korean scholarships",
    "description": "Seven mistakes that sink a Korean scholarship file before anyone reads the essay: late submission, wrong track, missing TOPIK, weak references. Fixes too.",
    "sections": [
      {
        "heading": "Which mistake kills a file fastest?",
        "paragraphs": [
          "The worst is **applying at the deadline without reading the guidelines**: missing documents, wrong forms, or the wrong application track, so the file is dropped before anyone reads the essay. The second group is language evidence: no TOPIK, an expired certificate, or a score below what the school asks."
        ],
        "items": [
          "- Submitting in the last 48 hours, with no time to fix paperwork.",
          "- Trusting a study-abroad group post instead of the official guidelines.",
          "- Picking the wrong track: applying to a university when the quota runs through the embassy.",
          "- No TOPIK, or no valid English certificate.",
          "- Reference letters that praise you without naming anything you did.",
          "- A study plan that names no supervisor and no lab.",
          "- Not checking notarisation and translation before sending."
        ]
      },
      {
        "heading": "Why does a late application lose the place?",
        "paragraphs": [
          "Korean scholarships usually run two tracks: through the Korean embassy in your country, or directly to a designated university. Each has its own deadline, form and submission route, and a file sent through the wrong one is not forwarded.",
          "Registration also closes when seats run out, not at the stated deadline. Test organisers in Vietnam close sign-up well before the test date, so book the exam before you build the application plan."
        ]
      },
      {
        "heading": "How much does missing TOPIK cost you?",
        "paragraphs": [
          "TOPIK is not the only requirement, but it is the cheapest filter a committee has. In many programmes **TOPIK 3** is the minimum to be considered, and **TOPIK 4** or above is where the extra points start.",
          "If you study in English, an English certificate covers part of the ground, but do not leave both missing. Pick one route, get one certificate valid for at least two years, and only then write the essay."
        ]
      },
      {
        "heading": "Is choosing by ranking wrong?",
        "paragraphs": [
          "Not wrong, just incomplete. The direct-to-university track depends on each department's quota, and a highly ranked school may hold fewer places than a mid-ranked one in the same field. Read the list of participating universities first, then rank them.",
          "What usually decides the outcome is the fit between your study plan and a supervisor. A polite email sent three months early is worth more than an essay that names the university and no one in it."
        ]
      },
      {
        "heading": "Mistake and fix, side by side",
        "paragraphs": [
          "Use the table below as a checklist before you press send. Each row is a mistake that has already cost someone a place."
        ],
        "table": {
          "head": [
            "Mistake",
            "Symptom",
            "Fix"
          ],
          "rows": [
            [
              "Late submission",
              "Three days left, nothing notarised",
              "Freeze the file two weeks early and have someone read it"
            ],
            [
              "Wrong track",
              "Applying to a school when the quota is embassy-side",
              "Re-read the application track section"
            ],
            [
              "Weak language evidence",
              "No TOPIK, certificate near expiry",
              "Sit TOPIK first, keep two years of validity"
            ],
            [
              "Generic references",
              "Letters that praise, never cite",
              "Give the writer one page of results with numbers"
            ],
            [
              "Vague study plan",
              "No supervisor, no lab",
              "Name two or three people and why they fit"
            ]
          ]
        }
      }
    ],
    "faq": [
      {
        "q": "Can I apply without TOPIK?",
        "a": "Yes for some English-taught programmes, but you compete from behind. If there is time, take TOPIK I first to put a level 2 result in the file, then move to TOPIK II. Do not leave both language routes empty."
      },
      {
        "q": "Should I apply through the embassy and the university?",
        "a": "No, each applicant picks one track per cycle. Applying to both gets you disqualified. Read the quota for each track, choose the one where your file is stronger, and keep the other for the next cycle."
      },
      {
        "q": "How many reference letters do I need?",
        "a": "Usually two, from a professor or a direct manager. Quality beats quantity: one letter that names what you did and the result is worth more than three that only praise. Ask at least a month before the deadline."
      }
    ]
  },
  "topik-i-va-topik-ii-khac-gi": {
    "title": "TOPIK I vs TOPIK II: structure and how to choose",
    "description": "TOPIK I is listening and reading, 200 points, levels 1-2. TOPIK II adds writing, 300 points, levels 3-6. Compare structure, scoring and which test to sit.",
    "sections": [
      {
        "heading": "How do TOPIK I and TOPIK II differ?",
        "paragraphs": [
          "**TOPIK I** is listening and reading only, 70 questions, 200 points, 100 minutes, levels 1-2. **TOPIK II** adds writing, 104 questions, 300 points, 180 minutes across two sessions, levels 3-6. They share one scoring system but differ entirely in difficulty and in what the result is good for."
        ],
        "table": {
          "head": [
            "Item",
            "TOPIK I",
            "TOPIK II"
          ],
          "rows": [
            [
              "Levels",
              "1, 2",
              "3, 4, 5, 6"
            ],
            [
              "Sections",
              "Listening, Reading",
              "Listening, Writing, Reading"
            ],
            [
              "Questions",
              "30 listening + 40 reading",
              "50 listening + 4 writing + 50 reading"
            ],
            [
              "Time",
              "100 minutes, one session",
              "180 minutes, two sessions"
            ],
            [
              "Maximum score",
              "200",
              "300"
            ]
          ]
        }
      },
      {
        "heading": "What score gives which level?",
        "paragraphs": [
          "There is no pass or fail, only a score that sets the level. In TOPIK I, **80 points** is level 1 and 140 is level 2. In TOPIK II the cut-offs are 120, 150, 190 and 230 for levels 3 to 6.",
          "Because the scales differ, never compare a TOPIK I score with a TOPIK II score. Someone with 180 out of 200 in TOPIK I can still land at level 3 in TOPIK II, since the writing section and the length of the reading passages jump sharply."
        ],
        "table": {
          "head": [
            "Level",
            "Score range",
            "Short description"
          ],
          "rows": [
            [
              "1",
              "80-139",
              "About 800 words, basic conversation"
            ],
            [
              "2",
              "140-200",
              "About 1,500-2,000 words, short paragraphs"
            ],
            [
              "3",
              "120-149",
              "Daily life, basic social situations"
            ],
            [
              "4",
              "150-189",
              "Simple news, routine work tasks"
            ],
            [
              "5",
              "190-229",
              "Academic and professional work"
            ],
            [
              "6",
              "230-300",
              "Abstract topics, high accuracy"
            ]
          ]
        }
      },
      {
        "heading": "Which test should you sit?",
        "paragraphs": [
          "Choose by goal, not by confidence. If you have studied six to twelve months, TOPIK I is enough for a D-4 language visa and for getting used to exam pressure. If you need a university admission condition or a job, **TOPIK II** is what your file needs."
        ],
        "items": [
          "- D-4 language study: TOPIK I level 2 is the usual ask.",
          "- University or graduate admission: usually TOPIK 3-4.",
          "- Jobs at Korean companies: TOPIK 4 or above is where the advantage starts.",
          "- Long-term residence: check the requirement for your specific status.",
          "- Under a year of study: sit TOPIK I first, do not jump."
        ]
      },
      {
        "heading": "Fees and test sites",
        "paragraphs": [
          "In Korea the fee is **KRW 40,000** for TOPIK I and **KRW 55,000** for TOPIK II. In Vietnam, IIG charges VND 550,000 and VND 770,000 including VAT, per each round's announcement.",
          "TOPIK I runs in the morning; TOPIK II starts in the early afternoon across two sessions with about a 30-minute break between them. Register on topik.go.kr for Korea, or through IIG's portal in Vietnam; registration closes when seats run out."
        ]
      },
      {
        "heading": "A route from zero to TOPIK II",
        "paragraphs": [
          "A realistic route takes 12 to 18 months at one to two hours a day: three months on the alphabet and basic grammar, three more on TOPIK I papers, then a switch to TOPIK II question types.",
          "Do not train for TOPIK II by grinding papers before you have 2,000 words. Its reading and listening sections assume a wide vocabulary, and no technique saves a score when the words are missing."
        ]
      }
    ],
    "faq": [
      {
        "q": "Is TOPIK I enough for a job?",
        "a": "It counts, but it is weak. Most Korean companies ask for TOPIK 4 or above for roles that use Korean, and some ask for 5. TOPIK I fits language-study applications and short-term visa conditions better than employment."
      },
      {
        "q": "Can I skip TOPIK I and sit TOPIK II?",
        "a": "Yes. The two tests are independent and there is no required order. Many people study to level 3-4 and go straight to TOPIK II. Just note the higher fee and the writing section, which needs a different skill from reading."
      },
      {
        "q": "How long is a TOPIK score valid?",
        "a": "TOPIK certificates expire, and most universities and employers only accept one that is still valid on the submission date. Work backwards from your application deadline when you pick a test date, rather than testing early and letting it lapse."
      }
    ]
  },
  "topik-ibt-thi-tren-may": {
    "title": "TOPIK IBT: how the computer test differs",
    "description": "TOPIK IBT has fewer questions, shorter sittings and typed writing. How it compares with the paper test, how scoring works, and how to register in Vietnam.",
    "sections": [
      {
        "heading": "What is TOPIK IBT and how is it different?",
        "paragraphs": [
          "**TOPIK IBT** is the computer-based version, with the same level system and the same standing as the paper test but fewer questions and shorter sittings: TOPIK I runs 70 minutes, TOPIK II 125 minutes, with no break between sections.",
          "The biggest difference is the **writing section**. You type instead of writing by hand, the number of writing tasks drops from four to three, and you can edit before submitting. Listening is delivered through your own headset, not a room speaker."
        ],
        "table": {
          "head": [
            "Item",
            "Paper (PBT)",
            "Computer (IBT)"
          ],
          "rows": [
            [
              "TOPIK I questions",
              "70",
              "52"
            ],
            [
              "TOPIK I time",
              "100 minutes",
              "70 minutes"
            ],
            [
              "TOPIK II questions",
              "104",
              "63"
            ],
            [
              "TOPIK II time",
              "180 minutes, two sessions",
              "125 minutes, no break"
            ],
            [
              "Writing section",
              "4 tasks, handwritten",
              "3 tasks, typed"
            ],
            [
              "Fee in Korea",
              "KRW 40,000 / 55,000",
              "KRW 70,000 / 95,000"
            ]
          ]
        }
      },
      {
        "heading": "IBT structure and scoring",
        "paragraphs": [
          "TOPIK I IBT has 26 listening questions in 30 minutes and 26 reading questions in 40 minutes, 200 points each, 400 in total. TOPIK II IBT has 30 listening in 35 minutes, 30 reading in 40 minutes and 3 writing tasks in 50 minutes, 600 in total.",
          "Because the scale differs from the paper test, the level cut-offs differ too. Never read an IBT score against the paper table: **level 2 on IBT is 236-400**, while level 2 on paper is 140-200."
        ],
        "table": {
          "head": [
            "Level",
            "TOPIK I IBT",
            "TOPIK II IBT"
          ],
          "rows": [
            [
              "1",
              "121-235",
              "-"
            ],
            [
              "2",
              "236-400",
              "-"
            ],
            [
              "3",
              "-",
              "191-290"
            ],
            [
              "4",
              "-",
              "291-360"
            ],
            [
              "5",
              "-",
              "361-430"
            ],
            [
              "6",
              "-",
              "431-600"
            ]
          ]
        }
      },
      {
        "heading": "How do you register in Vietnam?",
        "paragraphs": [
          "IIG Vietnam has been authorised by NIIED to run TOPIK IBT since 2025, and Vietnam was among the early countries. Round 12 sits on 21/03/2026 in Hanoi, Da Nang and Ho Chi Minh City, with fees of VND 900,000 for TOPIK I and VND 1,350,000 for TOPIK II.",
          "You register on topik.iigvietnam.com, prepare a 3x4 photo and images of your ID, and must pay within 15 minutes of finishing the form or the application is cancelled. Registration closes when seats run out, usually about two months before the test."
        ]
      },
      {
        "heading": "Tips for taking the test on screen",
        "paragraphs": [
          "Most marks lost on IBT come from handling rather than knowledge: slow typing, misclicks, and no habit of scrolling long passages on a screen."
        ],
        "items": [
          "- Practise typing Korean on a standard IME, aiming for 250-300 characters per 10 minutes.",
          "- Take the practice test in the IBT experience section of topik.go.kr to learn the interface and drag-and-drop items.",
          "- For writing, sketch your points on paper first and then type, instead of editing nonstop.",
          "- Use the headset and check the volume on the first listening question, not on a hard one.",
          "- Budget time per section; when a section ends the system moves on.",
          "- Flag questions you are unsure of, but never leave blanks before time runs out."
        ]
      },
      {
        "heading": "Has IBT replaced the paper test?",
        "paragraphs": [
          "No. The paper test remains the main route because it runs in more countries, while IBT expands year by year. According to the schedule on topik.go.kr, 2027 has **six IBT rounds**, from round 17 on 20/02 to round 22 on 27/11.",
          "If there is an IBT site near you, the computer test usually means fewer questions and a shorter wait for results. If not, do not build your whole plan on IBT: take the nearest paper round as your main option."
        ]
      }
    ],
    "faq": [
      {
        "q": "Is an IBT score accepted like a paper score?",
        "a": "Yes. According to topik.go.kr, IBT has the same standing and level system as the paper test and is accepted for study, visas and jobs. Only the scale and question count differ, so state that your score is IBT to avoid a wrong comparison."
      },
      {
        "q": "Is IBT harder than the paper test?",
        "a": "Not harder in knowledge, harder in handling. Fewer questions means each one carries more weight, and typed writing needs a different skill from handwriting. Slow typists commonly lose five to ten minutes in the writing section."
      },
      {
        "q": "How long until IBT results come out?",
        "a": "Results follow each round's own schedule and usually arrive sooner than paper results. The exact date is in the IIG round announcement and in the schedule section of topik.go.kr, so check it before you plan an application deadline."
      }
    ]
  },
  "topik-speaking-malhagi": {
    "title": "TOPIK 말하기: six questions, 30 minutes",
    "description": "TOPIK 말하기 (speaking) has six questions, 30 minutes and 200 points, scored on content, language and delivery. The six task types, scoring and how to practise.",
    "sections": [
      {
        "heading": "What is TOPIK 말하기?",
        "paragraphs": [
          "**TOPIK 말하기** is the separate speaking test: **six questions** in **30 minutes**, 200 points, six levels. You sit at a computer with a microphone, hear each prompt through a headset and answer against a countdown, with no examiner in the room.",
          "It is a standalone test, not part of TOPIK I or TOPIK II. The fee is KRW 80,000, the certificate is valid for two years, and the published rounds are listed as domestic sittings in Korea."
        ],
        "table": {
          "head": [
            "Task",
            "Type",
            "Prep",
            "Response"
          ],
          "rows": [
            [
              "1",
              "Answer a question",
              "20 sec",
              "30 sec"
            ],
            [
              "2",
              "Role-play from a picture",
              "30 sec",
              "40 sec"
            ],
            [
              "3",
              "Tell a story from pictures",
              "40 sec",
              "60 sec"
            ],
            [
              "4",
              "Complete a dialogue",
              "40 sec",
              "60 sec"
            ],
            [
              "5",
              "Interpret data",
              "70 sec",
              "80 sec"
            ],
            [
              "6",
              "Give an opinion",
              "70 sec",
              "80 sec"
            ]
          ]
        }
      },
      {
        "heading": "What do the six tasks test?",
        "paragraphs": [
          "Tasks 1 and 2 are the warm-up: answer a personal question and role-play a situation shown in a picture. Tasks 3 and 4 move to narration and dialogue completion, where you must hold the thread and switch honorifics by role.",
          "Tasks 5 and 6 carry the most weight: describe a chart and its trend, then argue a position. These two separate level 3 from level 5 more than anything else."
        ]
      },
      {
        "heading": "How is it scored?",
        "paragraphs": [
          "Examiners score three groups: **content and task performance**, **language use**, and **delivery**. The third covers pronunciation, intonation and speed, so grammatically correct speech read like a machine still loses marks.",
          "The scale is steep: below 20 is a fail, 20-49 is level 1, 50-89 level 2, 90-109 level 3, 110-129 level 4, 130-159 level 5 and 160-200 level 6."
        ],
        "table": {
          "head": [
            "Band",
            "Score range",
            "What it looks like"
          ],
          "rows": [
            [
              "Fail",
              "0-19",
              "Cannot answer familiar questions"
            ],
            [
              "Levels 1-2",
              "20-89",
              "Short answers, frequent errors, hard to follow"
            ],
            [
              "Levels 3-4",
              "90-129",
              "Handles familiar topics, errors still appear"
            ],
            [
              "Levels 5-6",
              "130-200",
              "Coherent argument, natural intonation"
            ]
          ]
        }
      },
      {
        "heading": "How do you practise the six tasks?",
        "paragraphs": [
          "Recording yourself and listening back is the highest-yield habit, because you cannot hear your own mistakes live. Fifteen timed minutes a day beats an hour of untimed talking."
        ],
        "items": [
          "- Task 1: prepare ten stock answers about yourself and deliver each in 30 seconds.",
          "- Task 2: learn a role-play frame that opens with a greeting and closes with thanks.",
          "- Task 3: narrate in time order, with clear connectors between pictures.",
          "- Task 4: drill honorific shifts by role; this is where most marks leak.",
          "- Task 5: memorise five chart description patterns and read figures as full sentences.",
          "- Task 6: outline three parts before speaking, one topic sentence each."
        ]
      },
      {
        "heading": "Where can you take it, and is it worth it?",
        "paragraphs": [
          "The published rounds are domestic sittings in Korea and there is no test site in Vietnam yet, so learners here must travel or wait for the test to expand. That is why it is still far less common among Vietnamese candidates than TOPIK I and II.",
          "Its practical value: institutions may use the speaking score for admission and hiring, and according to topik.go.kr a level 4 or above earns 3 extra points in the GKS self-financed scholarship selection. If you are aiming at that scholarship or a speaking-heavy field, it is a rare bonus."
        ]
      }
    ],
    "faq": [
      {
        "q": "Can you take TOPIK 말하기 in Vietnam yet?",
        "a": "No. IIG Vietnam currently runs the paper TOPIK and TOPIK IBT, while the speaking test is listed as a domestic sitting in Korea. To take it you must travel to Korea or wait for NIIED to announce more locations."
      },
      {
        "q": "Should a beginner take the speaking test?",
        "a": "Only once you are around level 3, because below that the score is low and does not serve any application. If a scholarship is the goal, secure your listening and reading first, then add speaking practice."
      },
      {
        "q": "How is speaking different from TOPIK II writing?",
        "a": "Writing tests how you organise a text; speaking tests reflex and delivery under time pressure. Good writers still stumble out loud, so you need separate timed, recorded practice. A writing score does not predict a speaking score."
      }
    ]
  },
  "topik-viet-cau-51-52": {
    "title": "TOPIK writing 51-52: task types and lost marks",
    "description": "Questions 51-52 are the two fill-in-the-blank items in TOPIK II writing. The task types that appear, a step-by-step method, and the errors that cost marks.",
    "sections": [
      {
        "heading": "What are questions 51-52?",
        "paragraphs": [
          "Questions 51 and 52 open the writing section of **TOPIK II** and belong to the **문장완성형** type (sentence completion): you read a short passage with blanks and write the missing part. Both are short constructed responses with no options to pick, scored on content and on language.",
          "The writing section has four tasks worth 100 of TOPIK II's 300 points. Questions 51-52 are the easiest marks on the paper, because the answer is usually one grammar pattern or one short clause, not an argument."
        ]
      },
      {
        "heading": "Which task types appear?",
        "paragraphs": [
          "Question 51 is usually a practical text: a notice, an advert, a message, a short email, with two blanks to fill. Question 52 is a short explanatory or comparative passage, also with two blanks, but it asks you to understand the relation between the two halves."
        ],
        "table": {
          "head": [
            "Question",
            "Text type",
            "Grammar focus",
            "Answer length"
          ],
          "rows": [
            [
              "51",
              "Notice, advert, message",
              "Sentence ending, tense, honorifics",
              "One short phrase"
            ],
            [
              "52",
              "Explanation, comparison",
              "Connectors, cause and effect",
              "One clause"
            ]
          ]
        }
      },
      {
        "heading": "A method that works",
        "paragraphs": [
          "Do not read each blank and guess. Read the whole passage first and decide what it is doing: telling whom, asking for what, explaining what. Only then look at the blanks."
        ],
        "items": [
          "- Step 1: read the passage and underline the connectors and endings already there.",
          "- Step 2: name the relation between the two halves: cause, contrast, purpose or condition.",
          "- Step 3: match the ending to the register; notices take polite endings, explanations take neutral ones.",
          "- Step 4: write the shortest clause that carries the meaning, with nothing extra.",
          "- Step 5: read the full sentence again and check tense and verb conjugation."
        ]
      },
      {
        "heading": "Which errors cost the most?",
        "paragraphs": [
          "The most common is **the wrong sentence ending**. If the passage uses 습니다 and you write 해요, the sentence can be correct in meaning and still lose marks for breaking register.",
          "The second is tense and irregular conjugation. Many candidates pick the right word and inflect it wrongly, losing the whole item. The third is writing too long: adding a clause the passage never implied pushes the answer off topic."
        ]
      },
      {
        "heading": "How to train in two weeks",
        "paragraphs": [
          "Two weeks is enough to lock these two items down if you train the right way. Each day, do five question-51 items and five question-52 items from past papers, timed at five minutes for all ten, then mark them and log each error by type.",
          "After ten days your error group becomes obvious: endings, connectors or spelling. Fixing that one group beats doing a hundred more items. Questions 53-54 are long-form essays with a different strategy, so do not train them the same way."
        ]
      }
    ],
    "faq": [
      {
        "q": "How many points are 51-52 worth?",
        "a": "The whole writing section is 100 of TOPIK II's 300 points across four tasks. Questions 51-52 are the shortest, so each is worth less than 53-54, but they are the easiest full marks on the paper if your basic grammar is solid."
      },
      {
        "q": "Can I write more than the blank needs?",
        "a": "Better not. The task asks you to fill the missing part, and extra ideas pull the passage off meaning and lose marks on task performance. One clause with the right grammar, register and meaning is a full answer."
      },
      {
        "q": "Do spelling mistakes lose marks?",
        "a": "Yes. The language criterion covers grammar and vocabulary, so spelling and conjugation errors both count. On a short item a single conjugation slip can cost most of the marks, so re-read before moving to the next question."
      }
    ]
  },
  "topik-doc-hieu-chien-luoc": {
    "title": "TOPIK II reading: strategy by question type",
    "description": "TOPIK II reading is 50 questions in 70 minutes. How to split the clock, handle six recurring question types, and keep speed as the passages get longer.",
    "sections": [
      {
        "heading": "What is in TOPIK II reading?",
        "paragraphs": [
          "The **TOPIK II** reading section is **50 questions in 70 minutes**, worth 100 of 300 points. That averages 84 seconds a question, but the first items are short and the last ones are many times longer, so splitting the clock evenly is the fastest way to run out of time with ten questions left.",
          "Reading marks are **not concentrated in one hard item**. Spending five minutes on a final passage costs four or five easy questions earlier, which is the most common mistake among first-time candidates."
        ]
      },
      {
        "heading": "How should you split the clock?",
        "paragraphs": [
          "The split below assumes difficulty rises with question number. Adjust it to your real speed after two or three timed papers.",
          "The rule: **the easy block must be finished before half the time is gone**, leaving enough for the long passages."
        ],
        "table": {
          "head": [
            "Block",
            "Time",
            "Target"
          ],
          "rows": [
            [
              "Questions 1-20",
              "20 minutes",
              "18-20 right, almost no re-reading"
            ],
            [
              "Questions 21-38",
              "25 minutes",
              "12-15 right, accept skipping 2-3"
            ],
            [
              "Questions 39-50",
              "20 minutes",
              "Read 6-8 passages properly, guess the rest"
            ],
            [
              "Last 5 minutes",
              "5 minutes",
              "Fill every blank, leave nothing empty"
            ]
          ]
        }
      },
      {
        "heading": "Six question types and how to handle them",
        "paragraphs": [
          "Each type has a tell in the paper. Spotting the tell before reading the whole passage saves 20-30 seconds a question, enough to rescue the last five or six."
        ],
        "table": {
          "head": [
            "Type",
            "Tell",
            "Method"
          ],
          "rows": [
            [
              "Grammar in a sentence",
              "Very short item, two similar options",
              "Read the whole sentence, name the relation, then choose"
            ],
            [
              "Vocabulary in context",
              "A word in bold, asking for the closest meaning",
              "Drop each option into the sentence, keep the one that preserves meaning"
            ],
            [
              "Ordering sentences",
              "Four loose sentences to arrange",
              "Find the opening sentence and the connectors, pair them up"
            ],
            [
              "Inserting a sentence",
              "One given sentence, four positions",
              "Read the lines before and after each slot, look for pronouns that refer back"
            ],
            [
              "Main idea",
              "Asks for 주제 or 요지",
              "Read the first and last sentence of each paragraph, skip the examples"
            ],
            [
              "Author's attitude",
              "Asks for 태도 or 생각",
              "Find evaluative adjectives and the closing claim"
            ]
          ]
        }
      },
      {
        "heading": "Vocabulary decides your speed",
        "paragraphs": [
          "No technique compensates for a thin vocabulary. At 84 seconds a question, every stop to look up a word costs another question. Learning words in the phrases they appeared in beats learning isolated lists.",
          "A practical routine: after each paper, collect 20-30 new words with their original sentence, and review them after one day, three days and seven days. After ten papers most of them recur, because TOPIK recycles topics steadily."
        ]
      },
      {
        "heading": "How to practise papers properly",
        "paragraphs": [
          "Untimed reading practice is close to useless, because the skill being built is decision speed, not comprehension."
        ],
        "items": [
          "- Do all 50 questions in 70 minutes without stopping to look words up.",
          "- Mark it and label each wrong answer: vocabulary, grammar, or misread question.",
          "- Re-read the passages you missed with no time limit and log new words with their sentences.",
          "- Retake the same paper a week later, aiming for five to eight more points.",
          "- In the last two weeks, revise only your own error group, no new papers."
        ]
      }
    ],
    "faq": [
      {
        "q": "Should I read the passage before the question?",
        "a": "For short passages yes, for long ones no. Read the question first so you know what to look for, then scan for the part that answers it. That saves time and avoids reading a long passage twice."
      },
      {
        "q": "What reading score do I need for TOPIK 4?",
        "a": "There is no fixed per-section score, because the level comes from the total across all three sections. To be safe, keep reading and listening strong, since writing is where self-taught candidates usually lose the most points on the paper."
      },
      {
        "q": "What if I run out of time on the last questions?",
        "a": "Fill every empty bubble before time ends, because wrong answers are not penalised. Pick the same option for the questions you never read to raise your odds, and never leave a blank, which is a guaranteed zero."
      }
    ]
  },
  "topik-nghe-hieu-chien-luoc": {
    "title": "TOPIK II listening: 50 questions and how to keep pace",
    "description": "TOPIK II listening has 50 questions worth 100 points inside 180 minutes. How to pace yourself, handle hard items and practise with real past papers.",
    "sections": [
      {
        "heading": "What is in the TOPIK II listening section?",
        "paragraphs": [
          "TOPIK II listening is **50 questions worth 100 points**, inside the 180 minutes of the test and one third of the 300 point total. Each correct answer is worth 2 points and wrong answers cost nothing. The audio plays once, so you mark the answer as you hear it and move on; there is no replay.",
          "The items run from easy to hard: short everyday dialogues, longer dialogues, lectures, then interviews and news. Those three groups need three different listening habits, so your strategy has to change across the 50 items instead of staying the same.",
          "At two points an item, points disappear fast. Sitting exactly on the 150 point line for level 4, eight more wrong answers cost 16 points and drop you to level 3. That is why holding the pace matters more than squeezing meaning out of every word."
        ]
      },
      {
        "heading": "How do you keep pace across 50 questions?",
        "paragraphs": [
          "The key is **not letting one hard item cost you the next three**. Each item gets very little time, mostly the silence between two recordings, so the decision has to be finished before the audio moves on. The grouping below is a practice heuristic, not a rule from the test organisers.",
          "One habit that works: before each item, read the four options with your eyes and predict the situation, then use the audio only to confirm or reject the guess. Active listening like this is far faster than hearing everything first and understanding afterwards.",
          "Items 35-42 are where pace usually breaks, because the lecture is long and there is no pause to catch up. Accept dropping one detail in order to keep the main question, rather than writing everything and losing both."
        ],
        "table": {
          "head": [
            "Item group",
            "Usual format",
            "What to do"
          ],
          "rows": [
            [
              "1-20",
              "Short dialogue: shopping, appointments, directions",
              "Answer immediately, no double checking"
            ],
            [
              "21-34",
              "Longer dialogue, main idea and speaker attitude",
              "Read the four options while waiting"
            ],
            [
              "35-42",
              "Lecture, radio, academic content",
              "Note two or three keywords, not whole sentences"
            ],
            [
              "43-50",
              "Interview, news, inference questions",
              "Follow the thread, drop stray details"
            ]
          ]
        }
      },
      {
        "heading": "Three mistakes that cost easy points",
        "paragraphs": [
          "These three mistakes come from exam technique, not from vocabulary or pronunciation. Fix them and listening scores usually move within two or three weeks of practice tests.",
          "From item 41 onwards the correct option usually paraphrases the audio instead of repeating its words. If you are still scanning for exact vocabulary, you will land neatly on the distractor the writers planted for you."
        ],
        "items": [
          "- Replaying the item you just missed in your head: the audio will not wait, and you lose the next two.",
          "- Translating word by word into your first language: by the end of the sentence the speaker is already on a new idea.",
          "- Not reading the options first: if you only read them after the audio, four similar choices blur together.",
          "- Taking too many notes: the scratch paper fills up and your eyes never return to it."
        ]
      },
      {
        "heading": "An eight week plan with real papers",
        "paragraphs": [
          "**The papers published on the official TOPIK site** are the closest material you can get: same voices, same speed, same question types. Download one set, do all 50 items, and mark it out of 100 to see where you stand before choosing a study plan.",
          "Weeks 1-2: listen again after marking and write out the items you missed. Weeks 3-5: one full set a week under a timer. Weeks 6-8: two sets a week, revising only the missed items by type instead of replaying the whole paper.",
          "Do not burn through a stack of papers in a week. Each set deserves three uses: timed first pass, a second pass item by item on what you missed, a third pass reading the transcript and collecting new words. One paper then becomes three different study sessions."
        ]
      },
      {
        "heading": "What happens after the listening section?",
        "paragraphs": [
          "When the audio ends you move straight into the writing section in the same first session. Do not spend writing time rechecking listening answers: what you marked stays **as it is**, because changes made on a hunch are usually wrong.",
          "Before time runs out, check for items marked twice or marked on the wrong line. That mechanical error costs real points and nobody flags it for you, and it happens most often when you rush the last few items.",
          "Afterwards, write down three numbers: items correct, items lost to pace, items lost to comprehension. Those last two need different remedies, so do not merge them into one vague feeling that your listening is bad."
        ]
      }
    ],
    "faq": [
      {
        "q": "Can you listen to the audio twice on TOPIK II?",
        "a": "No. The recording plays once and moves to the next item after a short pause. That is why you mark the answer immediately instead of saving them for the end. If you miss an item, pick one option and let it go, because trying to reconstruct it usually costs the next two or three items."
      },
      {
        "q": "What should a beginner use for listening practice?",
        "a": "Start with TOPIK I short dialogues, where the speed is slower and the vocabulary is familiar. Listen to one item, pause, read the transcript, then listen again. Once you catch about eight out of ten items in a TOPIK I set, move to the first half of a TOPIK II paper."
      },
      {
        "q": "Does daily Korean news listening raise scores fast?",
        "a": "News builds speed and social vocabulary, but it does not replace past papers. News has no questions and no four similar options, so you never practise choosing an answer under pressure. Use news as a supplement, around fifteen minutes a day, and keep past papers as the main work."
      }
    ]
  },
  "topik-tu-vung-theo-cap": {
    "title": "TOPIK vocabulary by level: how many words and how to learn them",
    "description": "How many words does each TOPIK level need? Reference counts from the standard curriculum, a three pass study routine and two mistakes that stall learners.",
    "sections": [
      {
        "heading": "How many words does each TOPIK level need?",
        "paragraphs": [
          "TOPIK does not publish a vocabulary list for its exams. The official reference figure comes from the **International Standard Curriculum of Korean** published by the National Institute of Korean Language: 10,635 words over six levels, from 735 at level 1 to 2,580 at level 6.",
          "That means roughly 10,600 words for the whole climb, more than fourteen times level 1. You do not need all of them before sitting an exam: each level adds about 1,100 to 2,600 new words, and much of that repeats across papers.",
          "With three months left, work backwards from the target. Twenty new words a day is about 1,800 in three months, enough to move from level 2 to level 3 if reviews hold; jumping to level 5 in the same window is not a plan."
        ]
      },
      {
        "heading": "Vocabulary by level",
        "paragraphs": [
          "The cumulative column is what you have to hold if you study steadily from level 1. The score column is the TOPIK I or TOPIK II band that level roughly maps to. Those cut-offs come from the official scale, not from what a university or scholarship sets on top."
        ],
        "table": {
          "head": [
            "Level",
            "New words",
            "Cumulative",
            "Matching score band"
          ],
          "rows": [
            [
              "1",
              "735",
              "735",
              "TOPIK I, 80 points and up"
            ],
            [
              "2",
              "1,100",
              "1,835",
              "TOPIK I, 140 points and up"
            ],
            [
              "3",
              "1,655",
              "3,490",
              "TOPIK II, 120 points and up"
            ],
            [
              "4",
              "2,200",
              "5,690",
              "TOPIK II, 150 points and up"
            ],
            [
              "5",
              "2,365",
              "8,055",
              "TOPIK II, 190 points and up"
            ],
            [
              "6",
              "2,580",
              "10,635",
              "TOPIK II, 230 points and up"
            ]
          ]
        }
      },
      {
        "heading": "Why not learn all 10,635 words before the test?",
        "paragraphs": [
          "Because the exam tests using words in context, not matching a list. Someone who knows 4,000 words, reads compound sentences and guesses unknown words will outscore someone who memorised 6,000 but only recognises them in isolation.",
          "The 10,635 figure is a landmark for locating yourself, not an entry requirement. If your target is level 4, the working zone is about 5,690 cumulative words plus the ability to read long sentences and extract the point of a paragraph.",
          "A quick check: open one reading passage at your target level and count unknown words in the first 100. Under five and you are ready for that level; over ten and you should step back one level and rebuild the base."
        ]
      },
      {
        "heading": "Three passes through each level",
        "paragraphs": [
          "Splitting each level into three passes keeps the load manageable and stops you from running too far ahead. Each pass has one clear test for moving on.",
          "**Pass 2 costs the most time**, roughly half of the study hours for a level. Do not skip it to reach pass 3 early, because pass 3 only works once you have met each word inside a sentence several times."
        ],
        "items": [
          "- Pass 1, recognition: the first 300 to 400 words of the level, only needing the meaning within two seconds.",
          "- Pass 2, usage: put each word into a sentence taken from a past paper or reading text, not one you invent.",
          "- Pass 3, discrimination: collect confusable pairs such as 비슷하다 and 같다, then answer choose-the-right-word items."
        ]
      },
      {
        "heading": "Two common mistakes",
        "paragraphs": [
          "The first is learning single words on one-sided cards. You know the Vietnamese meaning but fail to spot the word once it is conjugated or passive. Learn chunks instead, and always store one inflected form you will actually meet.",
          "The second is switching levels by mood: level 5 this week, back to level 2 next week because it felt hard. Every jump breaks the review chain, and words you already met stop reappearing at the right moment, so they quietly disappear.",
          "The cure for both is the same: keep **one word file per level**, and only add new entries once the old ones have cleared pass 2. A short file is easier to review and far less likely to be abandoned halfway."
        ]
      }
    ],
    "faq": [
      {
        "q": "Does TOPIK publish an official vocabulary list?",
        "a": "No. The organisers do not release word lists per level or per exam. The number usually quoted comes from the International Standard Curriculum of Korean, which is a reference for textbooks and schools rather than a syllabus for the test itself."
      },
      {
        "q": "Are 2,000 words enough for TOPIK level 4?",
        "a": "Not on count alone. Level 4 corresponds to roughly 5,690 cumulative words in the reference curriculum. Still, someone with 3,000 well used words who reads long sentences and guesses from context can pass level 4, while someone who memorised 5,000 but cannot read a paragraph will struggle."
      },
      {
        "q": "Should I study vocabulary by topic or by level?",
        "a": "By level first, by topic second. Levels tell you the volume and the rising difficulty, while topics group words the way memory likes them, such as hospitals, banks or job hunting. A workable routine is to move level by level and, inside each level, cluster words into four or five exam-adjacent topics."
      }
    ]
  },
  "kiip-la-gi": {
    "title": "What is KIIP? Levels, hours and visa or citizenship benefits",
    "description": "KIIP is Korea's integration programme run by the Ministry of Justice: five levels, 515 class hours, and waivers for residency and naturalisation checks.",
    "sections": [
      {
        "heading": "What is KIIP?",
        "paragraphs": [
          "KIIP is Korea's **Korea Immigration and Integration Program**, run by the Korean Ministry of Justice through socinet.go.kr. It consists of Korean language and social understanding classes, split into levels, for foreign residents living in Korea.",
          "What separates it from commercial Korean classes is that KIIP is a state programme tied to residency and citizenship files. Finishing a level is recorded in the ministry's system, and that record is what creates residency rights.",
          "Because it is tied to a file, KIIP is not a fast conversational course. Classes lean heavily on grammar, reading and social knowledge, which is exactly what the end-of-level test and the ministry's comprehensive test ask about."
        ]
      },
      {
        "heading": "How many hours are the five levels?",
        "paragraphs": [
          "The programme has one preparatory level and five main levels. Levels 1 to 4 run 100 hours each; level 5 is 70 hours of the basic course plus 30 hours of the advanced course. Counting level 0, the whole path is about 515 hours.",
          "Each level ends with its own assessment rather than one shared exam. Level 4 closes with the mid-programme assessment, while level 5 has two different comprehensive tests: one for permanent residency, one for citizenship."
        ],
        "table": {
          "head": [
            "Level",
            "Content",
            "Hours",
            "Assessment"
          ],
          "rows": [
            [
              "0",
              "Preparatory, script and classroom basics",
              "15",
              "None"
            ],
            [
              "1",
              "Beginner 1",
              "100",
              "Level 1 assessment"
            ],
            [
              "2",
              "Beginner 2",
              "100",
              "Level 2 assessment"
            ],
            [
              "3",
              "Intermediate 1",
              "100",
              "Level 3 assessment"
            ],
            [
              "4",
              "Intermediate 2",
              "100",
              "Mid-programme assessment"
            ],
            [
              "5",
              "Basic 70 hours plus advanced 30 hours",
              "100",
              "Residency test, citizenship test"
            ]
          ]
        }
      },
      {
        "heading": "What does KIIP exempt you from?",
        "paragraphs": [
          "This is the part that makes KIIP worth the hours for anyone staying long term. Completing the programme **waives the proof of Korean ability** for a permanent residency application, and also waives the on-site living conditions check, according to the ministry's list of benefits.",
          "For other statuses, KIIP results earn points and stand in for a Korean test certificate. For visa applications filed from abroad, the programme is listed as a way to be exempt from proving language ability.",
          "In other words, KIIP is not just a class. It is a document: you use the result to remove paperwork at the steps where other people submit a TOPIK certificate or a residency history."
        ],
        "items": [
          "- Permanent residency: no proof of Korean ability, no on-site check.",
          "- Changing or applying for another status: points awarded, language proof waived.",
          "- Visa applications from abroad: accepted as an exemption from language proof.",
          "- Citizenship: the written test is replaced by the KIIP comprehensive test."
        ]
      },
      {
        "heading": "KIIP and Korean citizenship",
        "paragraphs": [
          "Since 1 March 2018, the written test for naturalisation has been replaced by the **comprehensive test for citizenship applicants** inside KIIP. Anyone who finishes level 5 basic plus advanced and passes that test is exempt from the citizenship interview.",
          "There is another route for people who did not finish: after submitting the naturalisation file, you may sit the comprehensive test up to three times within one year. Passing that way lets the file proceed, but brings no interview exemption and is not recorded as completing the programme.",
          "Both routes shorten the waiting time for file review. That matters because naturalisation processing is measured in years, and every missing document pushes you back in the queue."
        ]
      },
      {
        "heading": "Who should take KIIP, and who can skip it?",
        "paragraphs": [
          "Anyone planning to stay long term should count KIIP in early: spouses of Korean citizens, workers with settled employment, people preparing a permanent residency file. For them, 515 hours buys a whole layer of paperwork removed.",
          "Short-term students usually do not need it. If you study for two years and leave, a TOPIK certificate serves admission, scholarships and job applications better, while KIIP only pays off when attached to a residency file.",
          "Eligibility and level placement are checked through the entry assessment on socinet, so read the rules for your visa type and your region rather than relying on what other people say. Each office can run different class schedules and intake rules."
        ]
      }
    ],
    "faq": [
      {
        "q": "Is KIIP free?",
        "a": "Tuition for the classes is funded by the state, so most learners pay nothing for the course itself. There are still costs such as textbooks and fees for the entry assessment or the comprehensive test. Amounts vary by region and by intake, so check socinet before you register rather than budgeting from hearsay."
      },
      {
        "q": "Does TOPIK level 4 exempt me from KIIP?",
        "a": "It does not exempt you from the whole programme. A TOPIK score is used for entry placement, so a stronger learner can start at a higher level instead of level 1. But residency and citizenship benefits only count once you complete the required levels, not from the placement score alone."
      },
      {
        "q": "How is KIIP different from a private language school?",
        "a": "KIIP is a Ministry of Justice programme with a common curriculum and assessment, and the result goes into your residency file. A private school teaches to its own goals, usually faster for conversation but producing no immigration paperwork. Choosing between them is choosing between speed of learning and file value."
      }
    ]
  },
  "eps-topik-thi-tieng-han-di-lam": {
    "title": "What is EPS-TOPIK? The Korean test for working in Korea",
    "description": "EPS-TOPIK has 40 questions, 100 points and 50 minutes, and feeds the E-9 visa. Unlike TOPIK it has no levels, no writing, and pass marks set by ranking.",
    "sections": [
      {
        "heading": "What is EPS-TOPIK?",
        "paragraphs": [
          "EPS-TOPIK is the **Korean language test of the Employment Permit System**, run by the Human Resources Development Service of Korea for foreigners who want to work in Korea on an E-9 visa. The test has 40 questions, 100 points and 50 minutes.",
          "The result is not a language certificate like TOPIK. It is the condition for entering the applicant pool: passers are listed, employers select from that list, and only then does the file move on to the visa stage.",
          "So the goal is not a tidy certificate but clearing a selection test. The two exams serve different purposes, and preparing for them looks different too."
        ]
      },
      {
        "heading": "How EPS-TOPIK is structured",
        "paragraphs": [
          "The test splits evenly between two skills, 20 questions and 50 points each, 25 minutes each. There is no writing section, no speaking section and no open question. Everything is four-option multiple choice.",
          "Reading covers vocabulary and grammar, practical information such as signs and forms, then passage comprehension. Listening covers sound and spelling, questions with pictures, then short dialogues or stories."
        ],
        "table": {
          "head": [
            "Section",
            "Content",
            "Items",
            "Points",
            "Time"
          ],
          "rows": [
            [
              "Listening",
              "Sound and spelling, pictures, dialogue or story",
              "20",
              "50",
              "25 min"
            ],
            [
              "Reading",
              "Vocabulary and grammar, practical information, comprehension",
              "20",
              "50",
              "25 min"
            ],
            [
              "Total",
              "Four-option multiple choice",
              "40",
              "100",
              "50 min"
            ]
          ]
        }
      },
      {
        "heading": "How is EPS-TOPIK different from TOPIK?",
        "paragraphs": [
          "The biggest difference is that there is **no fixed pass score**. TOPIK passes you against published cut-offs, while EPS-TOPIK is ranked: your score must clear the floor for your chosen industry, and candidates are taken from the top down until the quota is filled.",
          "That means there is no stable answer to how many points you need. The same score can pass in one industry and fail in another, depending on how many people applied and the quota for that round. It is why numbers repeated on forums are worth little.",
          "The second difference is scope. TOPIK tests academic and social Korean for university or professional work; EPS-TOPIK stays close to Korean in factories, construction sites and industrial daily life, matching the vocabulary of the standard textbook the agency publishes."
        ]
      },
      {
        "heading": "What are the eligibility requirements?",
        "paragraphs": [
          "The test is open to people aged 18 to 39 with no criminal record, no past deportation from Korea and no entry ban. These are the conditions published by the test operator, not criteria invented by prep centres.",
          "There are also limits on time already spent on E-9 or E-10 visas: no more than 5 years on each, and no more than 5 years combined across both. Anyone who has been to Korea several times should check this line carefully before registering."
        ],
        "items": [
          "- Aged 18 to 39 at the time of registration.",
          "- No criminal record and no past deportation from Korea.",
          "- Not subject to an entry ban.",
          "- No more than 5 years on E-9, no more than 5 years on E-10, no more than 5 years combined."
        ]
      },
      {
        "heading": "How to prepare properly",
        "paragraphs": [
          "The source material is the official standard textbook, free to download from the test site. Working through it matters more than a general conversation course, because the questions draw on exactly that vocabulary and those patterns.",
          "With 25 minutes for 20 items in each section, speed decides the result. Practise reading signs, forms and short passages against a clock instead of reading every character closely. An item lost to slowness hurts as much as one lost to an unknown word.",
          "Finally, study for the industry you intend to apply to. Factory, construction, agriculture and fishing vocabulary differ noticeably, and the practical reading items usually sit inside your own sector."
        ]
      }
    ],
    "faq": [
      {
        "q": "Do I need to learn writing for EPS-TOPIK?",
        "a": "No. The test is four-option multiple choice only, with no writing or speaking section. So do not spend time on essay practice or drilling individual sounds. Put the hours into fast listening comprehension and practical reading, the two sections that are actually scored."
      },
      {
        "q": "Does passing EPS-TOPIK mean I can go to Korea right away?",
        "a": "No. Passing only puts you in the applicant pool. An employer then selects your file, the two sides sign a contract, and only after that do you apply for the E-9 visa. Waiting time depends on the quota and the industry, and can run for months."
      },
      {
        "q": "How long is an EPS-TOPIK score valid?",
        "a": "Results are used for recruitment rounds within a validity period set by the operator, and each round has its own rules about reusing older scores. Because those rules change between rounds, read the announcement for the round you are entering instead of relying on last year's number."
      }
    ]
  },
  "topik-vs-ska-nen-thi-cai-nao": {
    "title": "TOPIK or SKA: which test fits your goal?",
    "description": "TOPIK is widely recognised, SKA is free and includes speaking. Compare item counts, fees, score scales and who accepts each test before you book.",
    "sections": [
      {
        "heading": "Should you take TOPIK or SKA?",
        "paragraphs": [
          "If your goal is **study abroad, a visa or a job**, take TOPIK, because most universities and companies name a TOPIK level in their requirements. Choose SKA when you need one test covering all four skills, want a free assessment, or your target school appears on the list that accepts SKA.",
          "The two exams are not interchangeable. TOPIK is the market standard, while SKA is a newer option that is cheaper and more convenient in some places, but with narrower paperwork coverage.",
          "This comparison sticks to the criteria you actually have to weigh: who accepts it, how often it runs, what it costs and what the test asks."
        ]
      },
      {
        "heading": "TOPIK and SKA side by side",
        "paragraphs": [
          "The figures below come from the official sites of both tests and the published table from the King Sejong Institute Foundation. TOPIK fees are in won and apply to candidates registering in Korea.",
          "Content differs too: SKA questions sit in daily situations such as asking directions, shopping or making appointments, while TOPIK leans on academic and professional material. If TOPIK passages feel remote from your daily Korean, SKA reads easier."
        ],
        "table": {
          "head": [
            "Criterion",
            "TOPIK (paper)",
            "SKA"
          ],
          "rows": [
            [
              "Skills",
              "Listening, reading, writing; speaking is separate",
              "Listening, reading, writing, speaking in one test"
            ],
            [
              "Items",
              "104 at TOPIK II",
              "113"
            ],
            [
              "Duration",
              "180 minutes at TOPIK II",
              "170 minutes"
            ],
            [
              "Score",
              "300 points, 6 levels",
              "800 points, 6 levels"
            ],
            [
              "Fee",
              "40,000 won for TOPIK I, 55,000 won for TOPIK II",
              "Free"
            ],
            [
              "Sessions",
              "15 in 2027",
              "3 in 2026"
            ],
            [
              "Recognition",
              "Most universities and employers",
              "Specific universities and scholarships"
            ]
          ]
        }
      },
      {
        "heading": "Where is SKA accepted?",
        "paragraphs": [
          "As of December 2025, SKA is used for study visa requirements at the Korean embassy in Uzbekistan, for admission at a group including Korea University, Kookmin, Wonkwang, Yeungnam, Kyungwoon, Sungkyul and Anyang, and for some programme-specific conditions.",
          "SKA is also used when selecting POSCO TJ Park Foundation scholars, so it carries real weight in some scholarship files. Against TOPIK, though, the list is short, and most universities do not mention SKA in their requirements.",
          "Its other advantage is that it is **free and scores speaking inside the total**. For someone strong in conversation but weak in essay writing that is a clear edge, since TOPIK keeps speaking in a separate test that has not been run abroad."
        ]
      },
      {
        "heading": "When is SKA the better choice?",
        "paragraphs": [
          "Three situations make SKA sensible: you have no application pending and just want to know your level; your target school is on the acceptance list; or you need a speaking score for a specific scholarship programme."
        ],
        "items": [
          "- You want a free level check before committing to TOPIK.",
          "- You live near a King Sejong Institute and a TOPIK test centre is far away.",
          "- Your scholarship or target university names SKA in its conditions.",
          "- You want a speaking score but cannot sit TOPIK Speaking, which is not offered abroad."
        ]
      },
      {
        "heading": "Should you take both?",
        "paragraphs": [
          "With time to spare, sitting SKA first and TOPIK later is a sensible order. SKA is free, gives you a benchmark and a real exam room, while TOPIK remains the document your file needs.",
          "Do not reverse the order if a deadline is close. Preparing for SKA does not substitute for preparing for TOPIK, because question types and text difficulty differ; SKA works as a checkpoint, not as a rehearsal for TOPIK.",
          "Finally, read the requirements of the exact school or employer you are targeting. One line in an admissions notice outweighs any general comparison table, including the one above."
        ]
      }
    ],
    "faq": [
      {
        "q": "Can SKA replace TOPIK for a visa?",
        "a": "Only in specific cases. SKA is currently listed for study visa requirements at the Korean embassy in Uzbekistan, not as a general rule for every country. If you are applying in Vietnam or for a work visa, use TOPIK and check the notice from the office handling your file."
      },
      {
        "q": "Is SKA harder than TOPIK?",
        "a": "Not necessarily. SKA adds speaking and short writing, so strong writers who speak poorly find it harder. On the other hand, its material is closer to daily life and has fewer long academic passages. Difficulty depends on your strengths rather than on a general ranking."
      },
      {
        "q": "What if my university is not on the SKA list?",
        "a": "Your file will most likely not count it. Universities usually accept only the certificates named in their admissions notice, and the SKA acceptance list is still short. Email the admissions office before you register for a test date, so you do not lose a session."
      }
    ]
  },
  "hoc-tieng-han-bang-anki": {
    "title": "Learning Korean with Anki: decks, settings and a review schedule",
    "description": "Anki keeps Korean vocabulary in long term memory when the cards and settings are right. How to build three card types, turn on FSRS and cap daily reviews.",
    "sections": [
      {
        "heading": "Why use Anki for Korean vocabulary?",
        "paragraphs": [
          "Anki is spaced repetition software: each card is scheduled for the moment you are about to forget, so you review less and remember longer. For Korean its main advantage is holding **a large word load** over months without a handmade review calendar.",
          "But Anki does not teach you to speak. It only keeps what you already understand, so cards should be made after you have met the word in a sentence, a reading text or a past paper. Making cards before understanding is the fastest route to a beautiful, useless deck.",
          "One thing to know before starting: the real cost of Anki is not card creation time, it is the number of cards due each day. Adding 50 new cards a day for a week builds a pile that lands on you in week three."
        ]
      },
      {
        "heading": "What should the decks contain?",
        "paragraphs": [
          "The three card types below cover most learners from TOPIK level 3 upwards. Do not build all three at once; start with the first for a month, then add the second once the review rhythm holds."
        ],
        "table": {
          "head": [
            "Card type",
            "Front",
            "Back",
            "New cards per day"
          ],
          "rows": [
            [
              "Single word",
              "Korean word with audio",
              "Meaning plus one example from a past paper",
              "10 to 15"
            ],
            [
              "Chunk",
              "A phrase that recurs in papers",
              "Meaning and the context it appears in",
              "5 to 10"
            ],
            [
              "Grammar",
              "Sentence with a blank",
              "Correct ending and why it fits",
              "3 to 5"
            ]
          ]
        }
      },
      {
        "heading": "Which settings should you change?",
        "paragraphs": [
          "Turn on **FSRS**, Anki's newer scheduling algorithm, instead of the older calculation. FSRS learns from your own review history, so intervals fit better, and you control how dense the schedule is through desired retention: set it higher and you review more, lower and you review less.",
          "Set the new cards per day limit below what you can really handle, around 10 to 15. That number is not a target to hit but a safety valve: when cards due pile up, you cut new cards rather than skip a session.",
          "Set a leech threshold so Anki flags cards you keep failing. A flagged card means the current question is not working, so rewrite it or split it into two smaller cards instead of answering it wrong again."
        ]
      },
      {
        "heading": "A realistic daily schedule",
        "paragraphs": [
          "A good session runs 15 to 25 minutes in a fixed order: cards due first, new cards second. Do it the other way and you spend the session on new cards and abandon the reviews, which is the part that actually builds long term memory."
        ],
        "items": [
          "- Clear all due cards, even if it means cutting the new cards for that day.",
          "- Answer single word cards out loud, so you practise pronunciation and not just recognition.",
          "- Stop at any card you fail three times and fix it in the same session, not tomorrow.",
          "- Spend ten minutes at the weekend deleting duplicates and cards that became too easy."
        ]
      },
      {
        "heading": "Three mistakes that kill a deck",
        "paragraphs": [
          "The first is a one-sided card with only a word and its meaning. You recognise the word on sight but cannot use it while listening, because the front has no audio and the back has no sentence.",
          "The second is stuffing five meanings into one card. Every review then demands the whole block, one wrong sense marks the card wrong, and it turns into a leech fast. Split by the most used meaning instead.",
          "The third is skipping sessions and returning two weeks later. FSRS moves every overdue card to the day you come back, and that wall of reviews is why many people quit Anki. Five minutes daily beats forty minutes weekly."
        ]
      }
    ],
    "faq": [
      {
        "q": "How many new cards should I add per day?",
        "a": "Ten to fifteen is sustainable for a student or a worker, because each new card returns several times in its first two weeks. During an exam sprint you can push to 25, but cut back as soon as the daily due count passes 150."
      },
      {
        "q": "Should I use a shared deck from the internet?",
        "a": "You can, but filter it. Shared decks often hold 5,000 to 10,000 cards, many of them words you have never met and will not meet for months. The workable approach is to keep the big deck as a lookup tool and make your own cards for words you meet in papers and reading."
      },
      {
        "q": "Can Anki replace listening and speaking practice?",
        "a": "No. Anki only keeps words and patterns in memory; it builds no listening or speaking reflex. You still need real audio and out loud speaking every day. Its value is time: with vocabulary handled, your listening session no longer stops every few seconds to look a word up."
      }
    ]
  },
  "shadowing-tieng-han": {
    "title": "Shadowing Korean: method, daily length and common mistakes",
    "description": "Shadowing means speaking along with audio about a second behind the speaker. Pick 30 second clips, follow four steps and hold a 15 minute daily session.",
    "sections": [
      {
        "heading": "What is shadowing and what does it do?",
        "paragraphs": [
          "Shadowing means speaking along with a recording, about a second behind the speaker, without stopping to understand. You copy the rhythm, stress and breathing points of a native speaker, so the exercise works on **speaking reflexes** rather than on vocabulary.",
          "In Korean the clearest gain is sentence endings and question intonation. Vietnamese learners often produce grammatically correct Korean that is flat in rhythm, and shadowing fixes rhythm faster than studying pronunciation rules.",
          "It does not replace vocabulary or writing practice. Shadowing only works once you understand about eight tenths of the clip; shadowing something you do not understand produces similar sounds with no meaning behind them."
        ]
      },
      {
        "heading": "Which material should you use?",
        "paragraphs": [
          "The criteria are simple: a transcript, a clear recording, and a segment of about 20 to 40 seconds. All three sources below are free and come with transcripts you can check against.",
          "Do not use news, entertainment clips or songs as your main material. They have no reliable transcript, usually carry background music, and the speaker does not hold a steady rhythm. They are fine for casual listening, useless for fixing your rhythm."
        ],
        "table": {
          "head": [
            "Source",
            "Segment length",
            "Best for"
          ],
          "rows": [
            [
              "TOPIK I dialogue sections",
              "15 to 30 seconds",
              "Beginners who need a slower rhythm"
            ],
            [
              "TOPIK II long dialogues",
              "30 to 60 seconds",
              "Intermediate learners aiming at natural speech"
            ],
            [
              "EPS-TOPIK standard textbook",
              "20 to 40 seconds",
              "Workers needing factory vocabulary"
            ]
          ]
        }
      },
      {
        "heading": "How do you do it in four steps?",
        "paragraphs": [
          "The four steps below cover one 30 second segment in about 10 minutes. Do not switch to a new segment in the same session; repetition is the part that produces change.",
          "Step 3 is the one people skip. Many listen once, read the transcript once and move on, so they never shadow long enough for the mouth to learn the rhythm. Keep this step for at least three passes per segment."
        ],
        "items": [
          "- Listen to the whole segment twice without the transcript, just to catch the content and the rhythm.",
          "- Read the transcript aloud once and mark the pauses and stress you hear.",
          "- Shadow the audio while reading the transcript, staying about a second behind.",
          "- Drop the transcript, shadow twice more, then record one pass and listen back to compare rhythm."
        ]
      },
      {
        "heading": "How many minutes a day is enough?",
        "paragraphs": [
          "**15 minutes a day** on one segment beats 60 minutes a week on six segments. Reuse the same clip for three to five days, because only around the third day do you start speaking it without the transcript.",
          "If you are preparing for an exam, put shadowing right after the listening paper. The segment you just got wrong is the best one to shadow, since you already have a concrete reason to hear it again.",
          "Do not schedule shadowing at the end of a tired day. The exercise needs ears and mouth working together, so 10 alert minutes beat 25 sleepy ones."
        ]
      },
      {
        "heading": "Four common mistakes",
        "paragraphs": [
          "The first is speaking louder than the recording to drown it out. You need to hear where your voice diverges from the speaker, so keep the audio slightly louder than yourself.",
          "The second is choosing material that is too hard. If you stop to look up three words inside 20 seconds, the clip is not ready for shadowing; step down a level instead.",
          "The third is reading rather than shadowing: your eyes stick to the transcript, your mouth reads evenly, and you stop following the audio rhythm. Drop the transcript on the last pass to test whether you really hold the beat. The fourth is changing material constantly: every new segment makes your ear start over, and you never reach the fluency that lets you correct intonation."
        ]
      }
    ],
    "faq": [
      {
        "q": "Do I need to understand the whole clip to shadow it?",
        "a": "About eight tenths of it. Below that you are practising sound catching rather than speaking, and it becomes hard to tell whether you hold the rhythm. Read the transcript once, look up the words blocking meaning, and only then start shadowing."
      },
      {
        "q": "Can I shadow and learn new words at the same time?",
        "a": "Better not. Shadowing uses ears and mouth, while noting words uses eyes and hands, so doing both makes each one worse. Shadow first, then write three to five words or chunks from the segment into a separate deck. Keep the writing for after the session, not between passes."
      },
      {
        "q": "What should a beginner shadow?",
        "a": "Start with short dialogues from TOPIK I papers, where the speed is slow, the sentences are short and the official transcript exists. Pick a 15 second segment on a familiar topic such as shopping or meeting a friend and keep that same clip for three days. Three days is the minimum before your mouth can say it without the paper."
      }
    ]
  },
  "dictation-tieng-han": {
    "title": "Korean dictation: choosing audio and a three step routine",
    "description": "Dictation fixes three problems at once: catching sounds, hearing verb endings and spelling correctly. How to pick a 20 second clip, chunk it and log errors.",
    "sections": [
      {
        "heading": "What does dictation actually fix?",
        "paragraphs": [
          "Dictation means listening to a segment and writing it out word for word. The exercise forces you to handle three things at once that reading and speaking let you skip: **catching final consonants**, **hearing verb endings** and **spelling correctly**.",
          "In Korean, final consonants and sound changes are where listening scores leak most. When writing, you cannot fall back on guessing the meaning, because the letters have to appear, so every misheard sound shows up on the page.",
          "It also measures your real level. Someone who follows the gist can still miss three or four spots in a 15 word sentence; reading those spots tells you whether you need pronunciation work or grammar work."
        ]
      },
      {
        "heading": "Choosing material: where to start",
        "paragraphs": [
          "Pick a segment with an official transcript and a length of about 20 seconds. The table below runs from easiest to hardest; do not start on the third row if the first one is still hard.",
          "Why the transcript matters: without it you cannot tell where you misheard, and the exercise turns into ordinary comprehension. An official transcript also shows spacing and numerals, things your ear can never confirm on its own."
        ],
        "table": {
          "head": [
            "Material",
            "Length",
            "Main difficulty"
          ],
          "rows": [
            [
              "TOPIK I short dialogues",
              "15 to 20 seconds",
              "Final consonants and numbers"
            ],
            [
              "TOPIK II long dialogues",
              "30 seconds",
              "Sound changes and speed"
            ],
            [
              "EPS-TOPIK standard textbook",
              "20 to 30 seconds",
              "Workplace vocabulary"
            ],
            [
              "Short news clips",
              "30 to 40 seconds",
              "Names and figures"
            ]
          ]
        }
      },
      {
        "heading": "The three step routine",
        "paragraphs": [
          "The steps below cover one 20 second segment in about 12 minutes. Keep the order, because step 2 only works while you have not looked at the transcript.",
          "Do not replay the whole clip while writing. Replaying short chunks keeps your place; replaying the whole segment forces you to hunt from the start again and you drop letters in the middle."
        ],
        "items": [
          "- Listen to the whole segment twice and write nothing, just count the sentences and identify who is speaking.",
          "- Replay in chunks of 3 to 5 seconds, pause after each and write it down, even if a chunk needs three replays.",
          "- Open the transcript, compare word by word, mark every difference and file it under sound, ending or spelling."
        ]
      },
      {
        "heading": "How should you log errors?",
        "paragraphs": [
          "Do not just underline the mistake. Next to each one, write what you actually heard, for example a different consonant or a dropped ending. That note is what reveals your pattern of error.",
          "After ten segments the mistakes cluster into two or three groups, usually final consonants and sentence endings. At that point stop adding segments and spend a week on that group, then return to harder material.",
          "The log also picks your next source. If most errors are names and figures, the news is too early for you; if they are endings, you need grammar rather than more listening hours."
        ]
      },
      {
        "heading": "How long before it shows?",
        "paragraphs": [
          "At 12 minutes a day, most learners see a clear drop in errors per segment after about three weeks. Do not measure by feel; keep an old segment and write it again a month later for a direct comparison.",
          "Progress is uneven. One week you may write a short easy segment cleanly, the next you miss nine spots in something harder. That means you raised the difficulty, not that you got worse.",
          "What to avoid is doing ten segments in one day and then nothing for a week. Dictation trains the ear, and the ear rewards steady repetition more than volume."
        ]
      }
    ],
    "faq": [
      {
        "q": "Can I do dictation without a transcript?",
        "a": "Better not. Without a transcript you cannot tell where you went wrong, and the exercise turns into ordinary listening comprehension. Choose material with an official transcript, such as released exam papers or the standard textbook, and only then start writing."
      },
      {
        "q": "Should I write by hand or type?",
        "a": "Handwriting is better at the start, because you have to recall the letter shapes and spell each syllable yourself. Typing is faster, but a Korean keyboard suggests completions that hide spelling mistakes, so errors slip through unnoticed. Once you are comfortable, typing lets you cover longer segments in the same time."
      },
      {
        "q": "Does dictation replace speaking practice?",
        "a": "No. Dictation trains the ear and spelling, not speaking reflexes. The two complement each other: dictation helps you hear final consonants, shadowing helps you produce them out loud. People who only dictate often understand well but still speak with flat rhythm, and they notice the gap only in a real conversation."
      }
    ]
  },
  "luyen-viet-hangul": {
    "title": "Learning to write Hangeul: correct stroke order and how to build speed",
    "description": "Stroke order for each group of Hangeul letters, why the square frame matters, a ten-minute daily drill and five mistakes Vietnamese learners make with a pen.",
    "sections": [
      {
        "heading": "What does correct Hangeul stroke order actually mean?",
        "paragraphs": [
          "Stroke order is the convention for writing each letter in the right direction and the right sequence: consonants go left to right and top to bottom; vertical vowels are written with the long vertical stroke first, horizontal vowels with the horizontal stroke first. Following it keeps letters even and makes your hand faster.",
          "Every syllable sits inside one square frame: the initial consonant on the left or on top, the vowel on the right or underneath, the final consonant (받침, batchim) at the bottom. **가** [ga] is ㄱ then ㅏ; **한** [han] is ㅎ, ㅏ then ㄴ. The frame never changes, so knowing stroke order lets you write any syllable."
        ]
      },
      {
        "heading": "Why does stroke order matter?",
        "paragraphs": [
          "Wrong stroke order does not change meaning, but it pushes letters out of the frame, makes strokes uneven and slows you down when you must write fast under exam pressure. The TOPIK writing section is marked on paper, so clear handwriting inside the frame keeps marks you already earned.",
          "That order is also the standard alphabet order, from ㄱ to ㅎ and then from ㅏ to ㅣ. **한글 맞춤법** (Korean spelling rules) fixes the number, order and names of the letters in Article 4, so it is a reference to check rather than trust to memory."
        ]
      },
      {
        "heading": "What is the stroke order for each group of letters?",
        "paragraphs": [
          "The four groups below cover almost everything you write in your first month. Learning by group beats memorising letters one by one, because each group follows one stroke direction."
        ],
        "table": {
          "head": [
            "Group",
            "Stroke order",
            "Example"
          ],
          "rows": [
            [
              "Vertical vowels: ㅏ ㅑ ㅓ ㅕ ㅣ",
              "ㅏ ㅑ: long vertical first, then the bar; ㅓ ㅕ: bar first",
              "아 [a], 어 [eo], 이 [i]"
            ],
            [
              "Horizontal vowels: ㅗ ㅛ ㅜ ㅠ ㅡ",
              "Long horizontal first, short bar after",
              "오 [o], 우 [u], 으 [eu]"
            ],
            [
              "Block consonants: ㄱ ㄴ ㄷ ㄹ ㅁ ㅂ",
              "Left to right, top to bottom",
              "가 [ga], 나 [na], 바 [ba]"
            ],
            [
              "Consonants with ㅎ: ㅎ ㅋ ㅌ",
              "Short mark, then the horizontal, then the rest",
              "하 [ha], 카 [ka], 타 [ta]"
            ],
            [
              "Combined vowels: ㅘ ㅝ ㅢ",
              "Base vowel first, second vowel after",
              "와 [wa], 워 [wo], 의 [ui]"
            ]
          ]
        }
      },
      {
        "heading": "Building speed: how long does it take?",
        "paragraphs": [
          "There is no universal timeline, but the method is clear: ten minutes a day, slow and in order first, then speed on the same passage. Do not move to new letters while the old ones still drift out of the frame.",
          "A common mistake is copying many different letters in one sitting. Writing one syllable twenty times teaches spacing and stroke height; writing twenty different syllables only teaches confusion."
        ],
        "items": [
          "- Weeks 1-2: the 40 letters in standard order, five times each, model in view.",
          "- Weeks 3-4: combined syllables, reading aloud while writing.",
          "- Weeks 5-6: five short sentences a day, timed, with the seconds noted.",
          "- From week 7: dictate a 50-word passage with no model in front of you."
        ]
      },
      {
        "heading": "Which letters do Vietnamese learners get wrong?",
        "paragraphs": [
          "Most errors come from reading Hangeul like Latin script: the eye is used to joined strokes and symmetric pairs. Korean treats every syllable as its own block, and several letters differ only in how long one stroke is."
        ],
        "items": [
          "- ㅓ and ㅗ: ㅓ has the long vertical on the right, ㅗ the long horizontal at the bottom.",
          "- ㅡ and ㅜ: ㅜ adds a short downward stroke.",
          "- ㅐ and ㅔ: only the short bar moves; say them aloud to separate 개 [gae] from 게 [ge].",
          "- Placing batchim to the right instead of centred at the bottom.",
          "- Joining syllables; each keeps its own frame even when you write fast."
        ]
      }
    ],
    "faq": [
      {
        "q": "Do I really have to follow stroke order?",
        "a": "Nobody grades your stroke order, but it decides whether letters sit evenly in the frame. Wrong order usually drags strokes off position and slows you down when speed matters. If you only ever type, skip it; if you sit TOPIK or fill in paper forms by hand, fix it early, because unlearning it later is harder."
      },
      {
        "q": "How long should I practise writing each day?",
        "a": "Ten focused minutes is enough at the start, as long as you write slowly and check a model. An hour of wrong-order writing only builds bad habits. Once the frame is automatic, cut to five minutes a day to keep your hand in, and move the rest of your time to reading and listening, which carry most TOPIK marks."
      },
      {
        "q": "Do adult learners need to start from scratch?",
        "a": "Yes, but not for long. If you can already read Hangeul, two to three weeks is usually enough to write inside the frame, because the problem is spacing and stroke height rather than letter recognition. The fastest route is copying the sentences you are currently learning to speak."
      }
    ]
  },
  "phat-am-tieng-han-co-ban": {
    "title": "Korean pronunciation basics: sound changes, stress and common Vietnamese mistakes",
    "description": "Six core sound changes with examples, how to handle stress and intonation, and the sound pairs Vietnamese speakers confuse, with a fix for each one.",
    "sections": [
      {
        "heading": "What is hardest about Korean pronunciation?",
        "paragraphs": [
          "The hard part is not individual letters but what happens when sounds meet: 한국 is read as written, yet 한국어 becomes [한구거]. You have to learn the **sound change** rules, and your ear must get used to three consonant types that Vietnamese does not clearly separate.",
          "The good news is that these rules are published officially: **표준 발음법** (Standard Pronunciation Rules), issued by the National Institute of Korean Language, with commentary on each article. You never have to guess a pronunciation, only look it up."
        ]
      },
      {
        "heading": "What are sound changes, and which types matter?",
        "paragraphs": [
          "A sound change is the final sound of one syllable being pulled toward the next syllable's initial sound. The six types below appear in almost every everyday sentence, so learning them early saves repair work later.",
          "Do not swallow the whole table in one sitting. Start with the three most common, linking, tensing and final neutralisation, then add the rest as you meet new words; each rule stays attached to a real word and lasts longer."
        ],
        "table": {
          "head": [
            "Change",
            "Example",
            "Read as"
          ],
          "rows": [
            [
              "Linking (연음)",
              "한국어",
              "[한구거] han-gu-geo"
            ],
            [
              "Nasalisation (비음화)",
              "국물",
              "[궁물] gung-mul"
            ],
            [
              "Tensing (경음화)",
              "학교",
              "[학꾜] hak-kkyo"
            ],
            [
              "Final neutralisation (평파열음화)",
              "꽃, 앞",
              "[꼳] kkot, [압] ap"
            ],
            [
              "ㅎ deletion (ㅎ 탈락)",
              "좋아",
              "[조아] jo-a"
            ],
            [
              "Palatalisation (구개음화)",
              "굳이",
              "[구지] gu-ji"
            ]
          ]
        }
      },
      {
        "heading": "How do stress and intonation work in Korean?",
        "paragraphs": [
          "Korean has no tones like Vietnamese, so Vietnamese speakers unconsciously assign a tone to each syllable and end up sounding sing-song. Korean uses length and phrase-level intonation: the first syllable of a phrase is clearer and slightly higher, and the sentence rises for a question and falls for a statement.",
          "So do not drill isolated syllables. Practise a short sentence of three to five words, then play your recording next to the original."
        ]
      },
      {
        "heading": "Which sounds do Vietnamese speakers mix up?",
        "paragraphs": [
          "The four groups below explain most comprehension failures in conversation. Each can be fixed with minimal pairs, two words that differ in exactly one sound."
        ],
        "items": [
          "- ㅓ and ㅗ: 어 [eo] differs from 오 [o] in lip rounding. Say 어 with flat lips, 오 with clearly rounded lips.",
          "- ㅡ and ㅜ: 으 [eu] is central with flat lips; 우 [u] is rounded. The pair 블 [beul] and 불 [bul] makes it obvious.",
          "- ㄱ ㄲ ㅋ: three degrees of tension, not three unrelated sounds. 가 [ga] is soft, 까 [kka] tense, 카 [ka] aspirated.",
          "- Finals: Korean releases only seven final sounds, ㄱ ㄴ ㄷ ㄹ ㅁ ㅂ ㅇ, which is why 밥 [bap] and 밧 [bat] sound the same.",
          "- Dropping the final sound entirely, so 사람 comes out as [sa-ra] and the listener cannot identify the word."
        ]
      },
      {
        "heading": "How do you practise without a native speaker to correct you?",
        "paragraphs": [
          "Ten minutes of **shadowing** a day, repeating a short sentence right after you hear it, beats reading an alphabet chart. Recording yourself and comparing with the original is the only way to catch errors you cannot hear in your own voice.",
          "When you check how a word is pronounced, use a dictionary with standard audio instead of guessing from spelling. For hard words, read the rule commentary so you know why it is read that way."
        ]
      }
    ],
    "faq": [
      {
        "q": "Sound changes or vocabulary first?",
        "a": "Both, but do not swallow the whole table in week one. Learn the three most common types, linking, tensing and final neutralisation, then add rules as you meet new words. That keeps each rule attached to a real word, which is far easier to recall than a rule list memorised before you have any vocabulary."
      },
      {
        "q": "Do Vietnamese speakers need to drop their tones?",
        "a": "You do not have to drop tones, only stop applying them to each Korean syllable. While speaking, hold the pitch steady through a phrase and let intonation move at the end. Listening to your own recording is the quickest way to hear yourself rising and falling mid-sentence as if reading Vietnamese."
      },
      {
        "q": "How long before I can understand native speech?",
        "a": "There is no fixed marker, but the ear usually adapts after several weeks of daily listening, not after a few sessions. Focused hours matter more than calendar months. Listening with subtitles and stopping at sentences you miss, then replaying them, beats passive listening by a wide margin."
      }
    ]
  },
  "tu-han-han-tieng-han": {
    "title": "Sino-Korean vocabulary: how to double your Korean word count",
    "description": "Why Vietnamese speakers have an edge with Sino-Korean words, how to learn by root families for four words per character, five traps, and notes that stick.",
    "sections": [
      {
        "heading": "What is Sino-Korean vocabulary?",
        "paragraphs": [
          "Sino-Korean words are Korean vocabulary of Chinese origin, read with Korean sounds. They make up a large share of academic and abstract vocabulary, so recognising them lets you guess new words far faster than learning each one separately. Vietnamese speakers have an edge because Vietnamese already has a matching Sino-Vietnamese layer.",
          "For example **학교** is 學校, which in Sino-Vietnamese reads hoc hieu and means school. **도서관** is 圖書館, Sino-Vietnamese do thu quan, meaning library. Both translate into Vietnamese almost word for word."
        ]
      },
      {
        "heading": "Why do Vietnamese learners pick these up faster?",
        "paragraphs": [
          "Because each Chinese character has a fairly stable Sino-Vietnamese reading, and the same character has a stable Korean reading too. Put the two sound tables side by side and you get a bridge: meet a new Korean word, guess the Sino-Vietnamese reading, then infer the meaning.",
          "The bridge is not perfect, but it works often enough to be worth training. The table below lists pairs you meet in the first week of any textbook."
        ],
        "table": {
          "head": [
            "Korean sound",
            "Sino-Vietnamese",
            "Example word"
          ],
          "rows": [
            [
              "학",
              "hoc",
              "학생 學生 [haksaeng] student"
            ],
            [
              "국",
              "quoc",
              "한국 韓國 [hanguk] Korea"
            ],
            [
              "인",
              "nhan",
              "한국인 韓國人 [hangugin] Korean person"
            ],
            [
              "수",
              "thuy",
              "수영 水泳 [suyeong] swimming"
            ],
            [
              "대",
              "dai",
              "대학교 大學校 [daehakgyo] university"
            ],
            [
              "년",
              "nien",
              "작년 昨年 [jangnyeon] last year"
            ]
          ]
        }
      },
      {
        "heading": "How do you learn a root family and get four words from one character?",
        "paragraphs": [
          "The efficient method is learning by family. Take one root character, collect four to six words containing it, and learn the cluster in one go. Memory works as a network, not as a flat list.",
          "With the character 학 學 you collect 학교 (school), 학생 (student), **유학** (study abroad) and 학원 (private academy). Four words, one root, and each new word only asks you to remember one extra syllable."
        ]
      },
      {
        "heading": "Which Sino-Korean words mislead Vietnamese learners?",
        "paragraphs": [
          "Not every word translates straight across. Some use familiar characters but have drifted away from the Vietnamese meaning, and this group causes most misreadings."
        ],
        "items": [
          "- **약속** 約束: a promise or an appointment, not the constraint that the Sino-Vietnamese reading suggests.",
          "- **취미** 趣味: a hobby, not the feeling that something is interesting.",
          "- 신문 新聞: a newspaper, not fresh news. News is 뉴스.",
          "- **공부** 工夫: studying, not the arduous training the characters suggest.",
          "- 편지 便紙: a paper letter, narrower than the Vietnamese reading of the characters."
        ]
      },
      {
        "heading": "How should you take notes on Sino-Korean words?",
        "paragraphs": [
          "For each new word, write four things on one line: the Korean spelling, the Chinese characters if you can find them, the Vietnamese meaning, and one short example sentence. The characters are the link to words you already know, and the sentence keeps the word in context.",
          "The standard Korean dictionary lists Chinese characters for Sino-Korean headwords, so you do not have to guess. Look it up once, write one line, and reread the old lines once a week; that is the whole system you need."
        ]
      }
    ],
    "faq": [
      {
        "q": "Do I need to learn Chinese characters?",
        "a": "Not compulsory, but knowing the characters helps you remember and guess faster. You only need to recognise the characters of frequent words, not write them. If you skip them you can still use Sino-Vietnamese readings as the bridge, you just lose one check when two words sound alike but mean different things."
      },
      {
        "q": "Are Sino-Korean words the majority of the vocabulary?",
        "a": "They are very common in writing, academic texts and news, but in daily conversation native Korean words appear more often than you would expect. Do not skew your study: use Sino-Korean vocabulary for reading and fast expansion, but keep learning native verbs and adjectives so your speech sounds natural."
      },
      {
        "q": "How many Sino-Korean words a week is reasonable?",
        "a": "Roughly three to five root characters a week, four words each, so 12 to 20 words. That is enough to meet them again in the same week's reading without turning study into a memorisation list. What matters more than the count is whether you meet them again in real sentences."
      }
    ]
  },
  "luong-tu-tieng-han": {
    "title": "Korean counters: 개, 명, 권, 장 and how to remember them",
    "description": "The eight most used counters with examples, how to choose native or Sino-Korean numbers, and a memory trick based on the shape of objects instead of rote lists.",
    "sections": [
      {
        "heading": "What is a counter in Korean?",
        "paragraphs": [
          "A counter is the word after a number telling you what is being counted: two **개** for two objects, three **명** for three people, one **권** for one book. Vietnamese has counters too, like cai, con, quyen, to, but Korean makes them obligatory, and picking the wrong one sounds jarring.",
          "Everyday conversation needs few of them. The eight below cover most shopping, counting people and counting household items."
        ]
      },
      {
        "heading": "Which counters should you learn first?",
        "paragraphs": [
          "Learn by meaning group rather than alphabetical order. People, books, paper and objects are the four groups you meet daily, so they earn your first week."
        ],
        "table": {
          "head": [
            "Counter",
            "Used for",
            "Example"
          ],
          "rows": [
            [
              "개",
              "general objects",
              "사과 두 개 [sagwa du gae] two apples"
            ],
            [
              "명",
              "people, neutral polite",
              "학생 세 명 [haksaeng se myeong] three students"
            ],
            [
              "분",
              "people, honorific",
              "선생님 두 분 [seonsaengnim du bun] two teachers"
            ],
            [
              "권",
              "books",
              "책 한 권 [chaek han gwon] one book"
            ],
            [
              "장",
              "sheets, tickets, photos",
              "표 두 장 [pyo du jang] two tickets"
            ],
            [
              "마리",
              "animals",
              "고양이 한 마리 [goyangi han mari] one cat"
            ],
            [
              "병",
              "bottles",
              "물 한 병 [mul han byeong] one bottle of water"
            ],
            [
              "대",
              "machines, vehicles",
              "자동차 한 대 [jadongcha han dae] one car"
            ]
          ]
        }
      },
      {
        "heading": "Can you use 개 for people?",
        "paragraphs": [
          "No, and this is an error that gets a strong reaction. 개 is for objects; for people you use **명** in ordinary speech and **분** for elders or anyone you owe respect. Two friends are 두 명, two teachers are 두 분.",
          "Do not confuse 분 with 사람 either. 사람 is the noun meaning person, while 분 is the honorific counter; 두 분 is complete on its own, with no extra 사람 needed."
        ]
      },
      {
        "heading": "When do you use native numbers and when Sino-Korean numbers?",
        "paragraphs": [
          "Counting objects and people takes native numbers: 하나, 둘, 셋, 넷, which shorten to 한, 두, 세, 네 before a counter. So you say 한 개 rather than 하나 개, and 세 명 rather than 셋 명.",
          "Sino-Korean numbers cover money, minutes, dates and large figures: 만 원, 삼십 분, 이 년. If you are counting something with a counter, reach for native numbers first; if you are talking about time, money or a figure on paper, use Sino-Korean."
        ]
      },
      {
        "heading": "How to remember counters without rote learning",
        "paragraphs": [
          "Tie each counter to an object you see daily and one fixed sentence. Memory holds images and sentences better than word-meaning pairs, so a line like 책 한 권 on your desk sticks harder than a table row.",
          "Another trick is grouping by shape: 장 for thin flat things, 권 for things that fold, 병 for liquid containers, 대 for things with a motor. When you forget, ask what the object looks like instead of trying to recall the counter's name."
        ],
        "items": [
          "- Each week pick two counters and write five sentences about objects in your room.",
          "- At the supermarket, count aloud in Korean: 사과 세 개, 물 두 병.",
          "- Keep one list of your own errors; using 개 for people is the one to remember.",
          "- Reread the eight-counter table each morning; no rewriting needed."
        ]
      }
    ],
    "faq": [
      {
        "q": "How many counters does Korean have?",
        "a": "More than a hundred if you count specialist terms, but only about twenty appear regularly in daily life. You do not need all of them. Learn the eight most common first and add others as you meet them, because rare counters belong to one trade or one product type."
      },
      {
        "q": "Do people and animals share a counter?",
        "a": "No. People take 명 or 분, animals take 마리. Say 고양이 두 마리 for two cats and 학생 두 명 for two students. Mixing the two groups sounds harsh, roughly like using an object word for a person in Vietnamese."
      },
      {
        "q": "Can native numbers be used for large quantities?",
        "a": "Only up to 99, and in practice Koreans rarely use native numbers above 20 for counting objects. For large amounts they switch to Sino-Korean numbers or speak in units like tens and hundreds. If you need 35 books, the natural route is a Sino-Korean number with the right counter."
      }
    ]
  },
  "kinh-ngu-tieng-han": {
    "title": "Korean honorifics: when to use them and the basic sentence-ending table",
    "description": "The three axes of Korean honorifics, a table of endings from formal to casual, how to use -si-, and the mistakes that put a sentence in the wrong seat.",
    "sections": [
      {
        "heading": "When do you use Korean honorifics?",
        "paragraphs": [
          "Honorifics apply when you speak to someone older, someone you do not know well, someone senior at work, or someone you just met. They are not a separate tense but three layers at once: raising the person you talk about, lowering yourself, and picking a sentence ending that fits the listener.",
          "Vietnamese learners tend to notice only the third layer, the ending, and forget the raised subject. The result is a sentence that sounds polite but sits in the wrong seat, for instance describing a teacher going to class with the verb you would use for yourself."
        ]
      },
      {
        "heading": "What is in the basic sentence-ending table?",
        "paragraphs": [
          "The six endings below cover most situations from the start. The level column tells you who to use them with; picking the wrong level is what Koreans notice immediately, while a small conjugation slip is usually still understood."
        ],
        "table": {
          "head": [
            "Ending",
            "Level",
            "Example"
          ],
          "rows": [
            [
              "-ㅂ니다 / -습니다",
              "formal polite",
              "갑니다 [gamnida] I go"
            ],
            [
              "-아요 / -어요",
              "polite everyday",
              "가요 [gayo] I go"
            ],
            [
              "-아 / -어",
              "casual, same age",
              "가 [ga] go ahead"
            ],
            [
              "-(으)세요",
              "polite request",
              "가세요 [gaseyo] please go"
            ],
            [
              "-(으)ㅂ시다",
              "suggestion, let us",
              "갑시다 [gapsida] let us go"
            ],
            [
              "-시-",
              "subject honorific",
              "선생님이 가세요 [seonsaengnimi gaseyo] the teacher goes"
            ]
          ]
        }
      },
      {
        "heading": "The subject honorific: when do you add -시-?",
        "paragraphs": [
          "Add -시- when the subject is someone you respect: a teacher, someone else's parents, a customer, your boss. 저는 갑니다 takes no -시- because the subject is you; 선생님은 가십니다 takes it because the subject is senior.",
          "Some verbs change word entirely rather than taking -시-. This group has to be memorised because no rule derives it."
        ],
        "items": [
          "- 먹다 (to eat) becomes **드시다**: 선생님은 진지를 드세요.",
          "- 있다 (to be, to stay) becomes **계시다**: 사장님은 사무실에 계세요.",
          "- 자다 (to sleep) becomes **주무시다**: 할머니는 일찍 주무세요.",
          "- 말하다 (to speak) becomes **말씀하시다**: 부장님이 말씀하셨어요.",
          "- 아프다 (to be ill) becomes **편찮으시다**: 어머니가 편찮으세요."
        ]
      },
      {
        "heading": "When should you not use honorifics?",
        "paragraphs": [
          "Do not apply honorifics to yourself or to your own family when speaking to a superior. The correct sentence is 저는 학생입니다, not 저는 학생이십니다. Likewise, when telling your boss about your father, say 아버지가, not 아버지께서.",
          "Do not use honorifics with close same-age friends or with people younger than you in a close relationship, because it sounds distant or sarcastic. Level is a question of relationship, not of grammatical right and wrong."
        ]
      },
      {
        "heading": "Which honorific mistakes do Vietnamese learners make?",
        "paragraphs": [
          "The four mistakes below repeat across almost every beginner, and all are quick to fix once you know them. The first is adding -시- to your own actions, usually because honorific sentences are so common that the pattern feels like the general polite form."
        ],
        "items": [
          "- 저는 가십니다 is wrong, because -시- is not used for yourself. Say 저는 갑니다.",
          "- 드시다 for your own eating is wrong: 저는 먹습니다, not 저는 드십니다.",
          "- Mixing 저 and 나 in one sentence: 저 is humble, 나 is casual, and they do not sit together.",
          "- Using -아/어 with strangers because it feels natural: with people you do not know, use -아요/어요 or -ㅂ니다."
        ]
      }
    ],
    "faq": [
      {
        "q": "Are honorifics required with strangers?",
        "a": "Yes, almost by default. With people you do not know, an older shop assistant or a new colleague, use -아요/어요 or -ㅂ니다 until they invite you to speak casually. Being too casual too early reads as disrespect, while using honorifics with a close friend is only slightly stiff and harms nothing."
      },
      {
        "q": "Do I have to learn the whole honorific table in week one?",
        "a": "No. Learn -ㅂ니다, -아요/어요 and -시- first, because those three cover most sentences you will say in your first six months. Irregular verbs like 드시다, 계시다 and 주무시다 come one or two a week as you meet them, always with an example sentence so you keep the context."
      },
      {
        "q": "Do I use honorifics with my own family?",
        "a": "With parents and grandparents, yes, because Korean marks age inside the family too. You speak to your parents with honorifics, but when you describe them to an older outsider you lower them again. That differs from Vietnamese, where you normally keep the same terms in both situations."
      }
    ]
  },
  "tieu-tu-tieng-han": {
    "title": "Korean particles: telling 은/는, 이/가 and 을/를 apart with examples",
    "description": "When to use eun/neun, when to use i/ga, how to pick the form with or without batchim, and contrast pairs to check your own sentences before handing them in.",
    "sections": [
      {
        "heading": "What are particles in Korean?",
        "paragraphs": [
          "**Particles** are suffixes attached to nouns to mark that noun's role in the sentence: topic, subject, object, place. Korean does not lean on word order the way Vietnamese does, so particles are what tell you who did what to whom.",
          "Dropping them does not make a sentence shorter, only vaguer. Beginners drop them because it feels natural, and Koreans end up asking for clarification."
        ]
      },
      {
        "heading": "How do 은/는 and 이/가 differ?",
        "paragraphs": [
          "The shortest explanation: 은/는 marks the **topic**, what the sentence is about, and usually carries contrast or given information. 이/가 marks the **subject**, typically introducing new information or stressing who did something.",
          "The table covers the four particles you meet most in the first line of any textbook."
        ],
        "table": {
          "head": [
            "Particle",
            "Role",
            "Example"
          ],
          "rows": [
            [
              "은 / 는",
              "topic, contrast, given information",
              "저는 학생입니다 [jeoneun haksaengimnida] I am a student"
            ],
            [
              "이 / 가",
              "subject, new information, emphasis",
              "제가 했습니다 [jega haetseumnida] I did it"
            ],
            [
              "을 / 를",
              "object",
              "밥을 먹어요 [babeul meogeoyo] I eat rice"
            ],
            [
              "에 / 에서",
              "destination, time / place of an action",
              "학교에 가요 [hakgyoe gayo] I go to school"
            ]
          ]
        }
      },
      {
        "heading": "Which examples make the difference obvious?",
        "paragraphs": [
          "Put two sentences side by side and ask which question each one answers. 저는 학생입니다 answers who you are, while 제가 했습니다 answers who did this.",
          "A practical shortcut: if the sentence contrasts with someone else or shifts to a new topic, use 은/는. If you are answering who or what, use 이/가."
        ],
        "items": [
          "- 누가 왔어요? (who came?) is answered with 제가 왔어요 [jega wasseoyo], not 저는 왔어요.",
          "- 저는 커피를 좋아해요 [jeoneun keopireul joahaeyo] implies someone else may like something else.",
          "- 한국어가 어려워요 [hangugeoga eoryeowoyo] presents new information: Korean is hard.",
          "- 한국어는 어려워요 implies a contrast: Korean is hard, other subjects are not."
        ]
      },
      {
        "heading": "Which form do you pick, with or without batchim?",
        "paragraphs": [
          "The rule is only about the final sound. Nouns ending in a consonant take 은, 이, 을; nouns ending in a vowel take 는, 가, 를. 책은, 학생이, 밥을 on one side; 커피는, 제가, 영화를 on the other.",
          "The common slip is choosing by feel, which makes a grammatically fine sentence sound off. Reading the noun plus particle aloud lets your ear correct you faster than reciting the rule."
        ]
      },
      {
        "heading": "When do 있다, 없다 and 좋다 take 이/가?",
        "paragraphs": [
          "With 있다, 없다 and adjectives of feeling such as 좋다, 싫다, 어렵다, the subject usually takes 이/가 rather than 을/를. So you say 시간이 없어요 [sigani eopseoyo], not 시간을 없어요.",
          "These patterns appear constantly in beginner speaking and writing tests, so memorising a few whole sentences beats reasoning each one out."
        ]
      }
    ],
    "faq": [
      {
        "q": "Is there a trick for choosing 은/는 or 이/가?",
        "a": "One short trick: ask which question the sentence answers. If it answers who or what, use 이/가; if it opens a topic or contrasts with something else, use 은/는. The trick is not absolute, but it handles most sentences you write at beginner and intermediate level."
      },
      {
        "q": "Is it wrong to drop particles?",
        "a": "In casual conversation Koreans drop them constantly and the sentence still works. In writing, exams and sentences with several nouns, dropping them makes the meaning vague. Beginners should keep particles until their ear is trained, because dropping early produces wrong-role sentences rather than more natural ones."
      },
      {
        "q": "Can 을/를 come before the subject?",
        "a": "Korean word order is flexible, so an object can precede the subject without changing the meaning, as long as the particle is right. 밥을 저는 먹었어요 still reads as I ate the rice. That is exactly why particles carry more weight than word order in Korean."
      }
    ]
  },
  "sentence-mining-tieng-han": {
    "title": "Korean sentence mining: turning shows and news into study material",
    "description": "How to pick sentences worth carding, a five-step routine using real shows and news, a three-line card template and how many sentences a day to mine.",
    "sections": [
      {
        "heading": "What is sentence mining?",
        "paragraphs": [
          "**Sentence mining** means learning vocabulary by taking whole sentences from real content such as shows, news and songs, then turning each sentence into a card with audio and context. Instead of isolated words you learn the exact sentence a Korean speaker used, with the situation attached.",
          "It works because memory holds context better than lists. A sentence you heard while watching something comes with images, tone and emotion, so meeting that word again brings the whole sentence back."
        ]
      },
      {
        "heading": "Which sentences are worth carding?",
        "paragraphs": [
          "The practical rule is a sentence with exactly **one thing you do not understand**. Three unknown words in one sentence means learning three things at once, which is how people quit; no unknown words means the sentence teaches nothing.",
          "Keep it short enough to read in three seconds, and pick sentences you could plausibly reuse. Drama dialogue, news openers and dictionary example sentences all qualify; a long argumentative paragraph from an editorial usually does not."
        ]
      },
      {
        "heading": "What does the five-step routine look like?",
        "paragraphs": [
          "The whole routine takes one evening per episode and ten minutes a day to review. The part people skip is the **audio**: a card without sound turns study into reading, while what you actually need is hearing that sentence in real conversation."
        ],
        "items": [
          "- Step 1: watch ten minutes with Korean subtitles, pausing at sentences you understand in meaning but not in words.",
          "- Step 2: copy the sentence as is, with a timestamp so you can find the audio again.",
          "- Step 3: look the unknown word up in a learner's dictionary, noting meaning and pronunciation.",
          "- Step 4: clip the audio of that exact sentence and attach it to the card.",
          "- Step 5: review on a spaced schedule, ten minutes a day, saying the sentence aloud before revealing the answer."
        ]
      },
      {
        "heading": "What should one card contain?",
        "paragraphs": [
          "Keep a card to three lines so card-making does not eat the evening you meant to spend studying. Front is the prompt, back is a short answer, and one note line records where you met the sentence."
        ],
        "table": {
          "head": [
            "Front",
            "Back",
            "Note"
          ],
          "rows": [
            [
              "Sentence with a gap: 저는 매일 아침에 ___을 해요.",
              "운동 [undong] exercise",
              "From a drama, episode 3, minute 12"
            ],
            [
              "Full sentence: 시간이 없어서 못 갔어요.",
              "I could not go because I had no time.",
              "Pattern -아서/어서 plus 못"
            ],
            [
              "Audio of the sentence, played on click",
              "English meaning, not the Korean text",
              "Listen first, read after"
            ]
          ]
        }
      },
      {
        "heading": "How many sentences a day should you mine?",
        "paragraphs": [
          "Five to ten sentences a day is sustainable alongside school or work, because each one needs repeated review before it sticks. Mining thirty in one day and then stopping for three days leaves you remembering far fewer.",
          "If you are preparing for an exam, mine the past papers instead of drama, since their sentences use the register and topics you will actually meet. Past TOPIK papers are published on the official site with answer keys, so no other source is needed."
        ]
      }
    ],
    "faq": [
      {
        "q": "Can I mine without clipping audio?",
        "a": "Yes, but slower. You can use dictionary example sentences that come with audio, or read the sentence aloud and record it on your phone. What to avoid is a text-only card, because that trains reading rather than hearing the sentence in real conversation."
      },
      {
        "q": "Should I mine sentences above my level?",
        "a": "No. A sentence with three or more unknown words forces constant lookups and will not stick, because nothing anchors it. Pick sentences missing one word; as your vocabulary grows, harder sentences become the right level on their own, with no change of method."
      },
      {
        "q": "How long before mining shows results?",
        "a": "The clearest sign usually comes after a few weeks, when words you mined start reappearing in new content. That is a better measure than cards created, because it shows the word moved from a list into listening comprehension. Do not measure progress by cards per day."
      }
    ]
  },
  "ke-hoach-hoc-tieng-han-6-thang": {
    "title": "A six-month Korean plan from zero to TOPIK 4",
    "description": "How many points TOPIK 4 needs, six months split into four stages, the daily work, and the points where plans break before the real exam arrives.",
    "sections": [
      {
        "heading": "Is six months from zero to TOPIK 4 realistic?",
        "paragraphs": [
          "Realistic if you study two to three hours a day consistently and are used to self-study. **TOPIK 4** is 150 to 189 points out of 300 on TOPIK II, roughly half the total, so you do not need to be strong everywhere, only solid in listening, reading and writing at intermediate level.",
          "The second condition is sitting the right test. TOPIK II has 50 listening questions, 50 reading questions and 4 writing questions in 180 minutes; knowing that structure from month one changes how you allocate study time."
        ]
      },
      {
        "heading": "Where does TOPIK 4 sit on the score scale?",
        "paragraphs": [
          "The table below is the paper-test scale, per the National Institute for International Education. The computer-based test uses a different scale, so check which format you registered for."
        ],
        "table": {
          "head": [
            "Level",
            "Paper-test score",
            "What it gets you"
          ],
          "rows": [
            [
              "TOPIK 1",
              "80-139 out of 200",
              "Enough for simple everyday exchanges"
            ],
            [
              "TOPIK 2",
              "140-200 out of 200",
              "Basic daily life"
            ],
            [
              "TOPIK 3",
              "120-149 out of 300",
              "University study is still hard; some jobs open"
            ],
            [
              "TOPIK 4",
              "150-189 out of 300",
              "The level usually required for admission and work"
            ],
            [
              "TOPIK 5",
              "190-229 out of 300",
              "Newspapers and professional work"
            ],
            [
              "TOPIK 6",
              "230-300 out of 300",
              "Near-native in written registers"
            ]
          ]
        }
      },
      {
        "heading": "How should the six months be split?",
        "paragraphs": [
          "Four stages, each with **one measurable target**. Do not grind a textbook from page one to the end, or you will run out of time before reaching the exam material."
        ],
        "table": {
          "head": [
            "Stage",
            "Target",
            "Main work"
          ],
          "rows": [
            [
              "Month 1",
              "Read and write the alphabet",
              "Alphabet, pronunciation rules, first 300 words"
            ],
            [
              "Months 2-3",
              "Beginner grammar in place",
              "Particles, sentence endings, basic tenses, 1,000 words"
            ],
            [
              "Months 4-5",
              "Move to real papers",
              "One listening and one reading paper a week, reviewing errors properly"
            ],
            [
              "Month 6",
              "Stabilise scores, drill writing",
              "Two essay answers a week, timed mock tests"
            ]
          ]
        }
      },
      {
        "heading": "What does a study day look like?",
        "paragraphs": [
          "Split the day by skill rather than by textbook, because the destination is a four-part exam, not the last page. A good day has listening, reading, review, and one speaking or writing block."
        ],
        "items": [
          "- 30 minutes dictating a short listening clip, then checking against the transcript.",
          "- 40 minutes reading one text and noting five new words with example sentences.",
          "- 20 minutes reviewing old cards, saying them aloud before revealing answers.",
          "- 30 minutes on one new grammar point, writing five sentences of your own.",
          "- 15 minutes retelling what you just studied in your own words, spoken or written."
        ]
      },
      {
        "heading": "Where do these plans usually break?",
        "paragraphs": [
          "The most common break is **month four**: learners realise they understand the lessons but still score badly on papers, and quit believing the method failed. This stage is normal, because sitting papers is a separate skill that needs its own practice.",
          "The second break is a skewed diet: nearly all study time on grammar and vocabulary, almost none on listening. Listening is a large share of the questions, so skipping it caps your score well below your vocabulary level."
        ]
      }
    ],
    "faq": [
      {
        "q": "Can I follow this plan without studying every day?",
        "a": "Yes, but keep three sessions a week rather than trying to cram at the weekend. Language needs evenly spaced contact, so three 90-minute sessions spread out beat one five-hour block. If your schedule tightens, cut new words rather than dropping listening."
      },
      {
        "q": "Which textbook should I use for these six months?",
        "a": "Pick one beginner series with listening and exercises, finish two volumes in the first three months, then switch to real papers. Do not change series midway, because each orders vocabulary differently and you end up relearning known words. The past papers on the TOPIK site are free and ready to use."
      },
      {
        "q": "Should I take a mock test before the real one?",
        "a": "At least twice, timed, in the real section order. The goal is not a high score but finding where you run out of time and which question types cost you marks. People who skip mocks are usually shocked that the reading section is longer than expected and that they never reach the last questions."
      }
    ]
  },
  "ngay-thi-topik-can-mang-gi": {
    "title": "What to bring on TOPIK test day: documents, items and timing",
    "description": "On TOPIK day you need an admission ticket and photo ID, and one missed entry time costs you the whole test. Here is the full checklist and what to avoid.",
    "sections": [
      {
        "heading": "What do you need to bring on TOPIK test day?",
        "paragraphs": [
          "Two things are mandatory: your **수험표** (admission ticket, printed on paper) and **신분증** (passport or another photo ID showing your date of birth, name and a valid expiry date). The computer-marking pen for the multiple-choice sheet is handed out in the room. Phones and every other electronic device must be switched off and handed to the invigilator.",
          "Everything else is comfort, not requirement. Expired or mismatched documents are the most common reason candidates are turned away at the first document check, before the test even starts."
        ]
      },
      {
        "heading": "What time should you arrive? TOPIK I and TOPIK II timings",
        "paragraphs": [
          "Korean mission guidelines state that candidates must **enter the room 30 minutes before the start**, and that nobody is admitted once the test has begun. The entry time, not the start time, is the deadline you should plan around.",
          "TOPIK II runs in two 교시 (sessions) with a break of about 20 minutes. During the break you stay in your seat, you cannot open the booklet or use a phone, and the answer sheet from the previous session must be submitted as instructed."
        ],
        "table": {
          "head": [
            "Test",
            "Enter room",
            "Starts",
            "Ends"
          ],
          "rows": [
            [
              "TOPIK I (듣기, 읽기)",
              "09:10",
              "09:40",
              "11:20"
            ],
            [
              "TOPIK II session 1 (듣기, 쓰기)",
              "12:20",
              "12:50",
              "14:40"
            ],
            [
              "TOPIK II session 2 (읽기)",
              "15:00",
              "15:10",
              "16:20"
            ]
          ]
        }
      },
      {
        "heading": "What is allowed and what is banned?",
        "paragraphs": [
          "The banned list is wider than phones. Smart watches, wireless earbuds, pocket calculators, paper and electronic dictionaries, and your own scratch paper are all unusable inside the room.",
          "Some rooms allow a clear water bottle with the label removed, kept on the floor. Ask the invigilator when you enter rather than putting it on the desk, because individual test centres apply the rules slightly differently."
        ],
        "items": [
          "- **수험표**: print it from topik.go.kr, and keep a second copy in your bag.",
          "- **신분증**: a passport is the safest option for international students; a student card is usually refused.",
          "- Pencil and eraser for rough work; the marking pen is provided.",
          "- Do not take a large backpack to your desk; bags go to the area the invigilator assigns.",
          "- Do not bring any device that can connect to a network."
        ]
      },
      {
        "heading": "Which mistakes get you disqualified?",
        "paragraphs": [
          "The worst one is letting a device make noise during the test. A single alarm vibrating inside a bag is enough for the invigilator to file a report, and the consequence goes beyond losing your answer sheet.",
          "The second is writing in the wrong section. During the listening test you may only mark listening answers, and during reading and writing only the matching answers. Marking another section counts as a rule violation even when you are only trying to save time."
        ]
      },
      {
        "heading": "How should you prepare the day before?",
        "paragraphs": [
          "Print 수험표 the day before and check the room address on a map, not just the university name. Many campuses have buildings far apart, and exam halls can close their doors before the entry cut-off.",
          "Leave 30 minutes earlier than you think you need, carry a passport valid for at least six months, and eat something light. TOPIK II runs over four hours, so how you eat directly affects your concentration in the writing section. If the test centre is far, arrive the night before and stay near a subway station, because traffic on the morning of the test is unpredictable."
        ]
      }
    ],
    "faq": [
      {
        "q": "Can I use my own pencil?",
        "a": "You may bring a pencil and eraser for rough work, but the multiple-choice sheet must be marked with the computer pen handed out in the room. Do not buy your own marking pen and fill the sheet yourself: the scanner only reads the official pen, and the invigilator will make you redo it."
      },
      {
        "q": "Can I enter if I am five minutes late?",
        "a": "No. The rules say nobody is admitted once the test has started, with no exception for traffic or a crowded lift. You are required to be there 30 minutes before the start, so plan for the time needed to find the room and queue for document checks."
      },
      {
        "q": "Is a switched-off phone in my bag acceptable?",
        "a": "It is still a risk. The rules require devices to be handed to the invigilator, not merely switched off, because alarms can still fire. The safest option is to leave the phone at home or check it at the designated area and collect it only after the test ends."
      }
    ]
  },
  "han-quoc-tang-hoc-phi-2027": {
    "title": "Korean university tuition in 2027: will international students pay more?",
    "description": "Korea is scrapping a national scholarship scheme in 2027, opening the door to tuition rises. How international students are affected and what to check first.",
    "sections": [
      {
        "heading": "Will tuition at Korean universities rise in 2027?",
        "paragraphs": [
          "Probably, but not at a single nationwide rate. From 2027 the Korean Ministry of Education is abolishing the **National Scholarship Type II**, the scheme that effectively kept tuition frozen, so many universities will adjust their fees. For international students the rate is set by each university, and some in the capital region already charge more than for domestic students."
        ]
      },
      {
        "heading": "What actually changes from 2027?",
        "paragraphs": [
          "National Scholarship Type II (국가장학금 Ⅱ유형) was a grant tied to a university holding tuition steady. With it gone, the pressure to freeze disappears, and former presidents of provincial private universities told the education press that they need **tuition normalisation** to cover teaching costs.",
          "The ministry has also said it will remove subsidiary regulations that sit outside the statutory tuition cap. On international students specifically, it states clearly that charging more than domestic students is each university's own decision, not a rule imposed on all of them."
        ]
      },
      {
        "heading": "Why would a university charge international students more?",
        "paragraphs": [
          "A ministry official responsible for internationalisation argues that domestic students pay below the real cost because their families pay taxes, while international students do not. The gap therefore has a financial rationale, not only a fairness problem.",
          "Universities are also monitored for handing out excessive scholarships, since heavy discounting is read as a sign of low-quality programmes. The IEQAS certification includes a **tuition burden ratio**: international students must cover at least 80 percent of tuition, or 70 percent outside the capital region, and 80 percent for Korean-language programmes."
        ]
      },
      {
        "heading": "Which universities are moving first?",
        "paragraphs": [
          "Seoul National University plans to open a **Global Talent Division** for international students from the autumn 2027 semester and is considering charging more than it does for Korean students. The stated reason is extra intensive Korean classes, foundation courses and one-to-one tutoring, but the amount is not fixed.",
          "In return, SNU is preparing a package covering full tuition plus 1 million won per month in living costs for roughly the first three semesters, expected for about 36 students in the first cohort. This is a **proposal under discussion**, not a school-wide policy for later cohorts."
        ]
      },
      {
        "heading": "What should Vietnamese applicants check before applying?",
        "paragraphs": [
          "Do not compare universities using the number on a Vietnamese-language recruitment page. Open the international student page, read the tuition for your specific major, then subtract only the scholarship you are certain to receive.",
          "One easily missed point is the refund policy. The ministry is drafting a standard contract with recruitment agencies and amending the Higher Education Act to require refunds to an account in the student's name when a visa is refused, so ask about that clause before transferring money."
        ],
        "items": [
          "- Tuition for your major, not the university's average tuition.",
          "- Scholarship percentage and the conditions for keeping it each year.",
          "- Whether the university holds IEQAS certification, which is linked to visa screening.",
          "- Refund conditions if a visa is refused or you withdraw before enrolment.",
          "- Living costs near the campus, since a 2 million won tuition difference can vanish in rent."
        ]
      }
    ],
    "faq": [
      {
        "q": "Is any law forcing universities to raise fees for foreigners?",
        "a": "No. No regulation sets a separate tuition rate for international students. The ministry is only abolishing National Scholarship Type II from 2027 and leaving the rate to each university, so different schools will choose different approaches and different timing."
      },
      {
        "q": "Will scholarships cover the increase?",
        "a": "It depends on the university and the major. Entrance-based scholarships usually apply to the first year only, and after that they depend on your grade point average. When budgeting, assume from year two that you hold a partial scholarship and prepare for the full tuition rate."
      },
      {
        "q": "When will SNU start charging international students more?",
        "a": "There is no official date. The plan is under consideration for the first cohort of the Global Talent Division, expected to enrol in autumn 2027, and still has to pass the university's tuition decision process. Students in other departments are not affected for now."
      }
    ]
  },
  "thieu-ky-tuc-xa-han-quoc": {
    "title": "Korea's dormitory shortage: where Seoul students live and what rent costs",
    "description": "Only 12.7 percent of international students in Korea get a dormitory bed. The rest rent with large deposits while Seoul rents keep climbing month by month.",
    "sections": [
      {
        "heading": "Why is student housing in Korea so short?",
        "paragraphs": [
          "Because dormitories cannot keep up. A Korean government survey found that **91.9 percent of international students** rent or share housing under the jeonse and monthly-rent system, while only **12.7 percent** live in a dormitory. In Seoul, universities hold beds for roughly 11 percent of international students, so most have to find a room with a large deposit.",
          "This is not limited to a few campuses. Average dormitory capacity across all 408 Korean universities is about 22.2 percent, and in the capital region it is lower still, at around 17.8 percent. At most universities domestic students get beds first, so international students arriving later are left with places further out."
        ]
      },
      {
        "heading": "The 2026 numbers at a glance",
        "paragraphs": [
          "Korea hosted about 308,000 international students as of December 2025, more than half of them in Seoul, Gyeonggi and Incheon. Bed supply is therefore badly misaligned with where students actually study. The housing problem is therefore concentrated in Seoul rather than spread across the country."
        ],
        "table": {
          "head": [
            "Indicator",
            "Figure"
          ],
          "rows": [
            [
              "International students in Korea (Dec 2025)",
              "About 308,000"
            ],
            [
              "Students renting or sharing housing",
              "91.9 percent"
            ],
            [
              "Students in dormitories",
              "12.7 percent"
            ],
            [
              "Dormitory capacity nationwide (Oct 2025)",
              "22.2 percent"
            ],
            [
              "Dormitory capacity in the capital region",
              "17.8 percent"
            ],
            [
              "Seoul international students without a university bed",
              "About 56,200"
            ]
          ]
        }
      },
      {
        "heading": "How much is rent in Seoul in 2026?",
        "paragraphs": [
          "Monthly rents across all Seoul housing rose about 7.6 percent in the year to August 2026, pushing the average above 1.3 million won a month for the first time. Studios near the ten main universities rose 7.7 percent to about **625,000 won a month**, before utilities and maintenance fees.",
          "Cushman & Wakefield estimates Seoul universities enrolled about 62,900 international degree students in April 2026, of whom only about 6,700 were in dormitories. Roughly 56,200 had to enter the private rental market, and that figure could reach about 64,700 by 2028. Most students pick a studio near a subway station to cut commuting time, even at a higher price."
        ]
      },
      {
        "heading": "Should universities give foreigners priority for dorm beds?",
        "paragraphs": [
          "Some universities do, and the backlash is immediate. In early 2026 Jeonbuk National University announced it would allocate its largest dormitory to international students for a national project, then withdrew the plan after domestic students objected.",
          "The episode shows the shortage is not only about money. It is a division of scarce beds between two groups of students who are both short of housing, which leaves universities with no quick fix that avoids controversy. New supply is limited too: only about 2,300 extra beds are due by 2028 from projects already under construction."
        ]
      },
      {
        "heading": "How do you find housing without overspending?",
        "paragraphs": [
          "The practical order is a dormitory first, then a 고시원 or share house, and a rented 원룸 last. Dormitories are cheapest but fill quickly, 고시원 needs no large deposit but the room is tiny, and **원룸** contracts can require a deposit running into tens of millions of won. If your Korean is still weak, spend the first semester in a dormitory or share house where someone can help you."
        ],
        "items": [
          "- Apply for the dormitory the moment the portal opens, often before your visa result.",
          "- Ask the university about **기숙사 우선 배정** for first-year international students.",
          "- For a 고시원, view the room in person and ask whether utilities and meals are included.",
          "- For a 원룸, check that the contract states the deposit, the term and the refund conditions.",
          "- Never transfer a deposit before signing or meeting the landlord."
        ]
      }
    ],
    "faq": [
      {
        "q": "What share of international students live in Korean dormitories?",
        "a": "According to the 2025 survey of foreigners' residence, only 12.7 percent live in a dormitory, while 91.9 percent rent or share housing. That is far below the 22.2 percent average dormitory capacity across universities, because many beds are reserved for domestic students."
      },
      {
        "q": "Where is the cheapest option without a dormitory?",
        "a": "A 고시원 is usually the cheapest because it needs no large deposit and many include meals, though the room is very small and there is no private kitchen. A share house costs a little more but offers shared space, which suits students staying longer who want to speak Korean daily."
      },
      {
        "q": "Are rental deposits in Seoul expensive?",
        "a": "Yes, relative to a student budget. The common jeonse and monthly-rent arrangement requires a deposit from a few million to tens of millions of won, on top of monthly rent. That is why many students choose dormitories or co-living, where the deposit is low but rent runs about 20 percent higher."
      }
    ]
  },
  "han-quoc-thu-hut-sinh-vien-quoc-te": {
    "title": "Korea hits 300,000 international students a year early: what changed?",
    "description": "Korea reached its 300,000 international student goal ahead of schedule with 307,464 in 2026. The new policy shifts from chasing numbers to controlling quality.",
    "sections": [
      {
        "heading": "Has Korea reached 300,000 international students?",
        "paragraphs": [
          "Yes, a year early. The Ministry of Education reported **307,464 international students** in 2026, up nearly 70 percent from about 182,000 in 2023, against a target of 300,000 set for 2027. That ended the Study Korea 300K strategy ahead of schedule and forced a rewrite of its priorities.",
          "The target was not met through one grand reform. It came from expanded recruitment at provincial universities short of domestic students, plus rising demand across Asia as the United States, Britain and Canada tightened visa rules. In other words, supply and demand pushed the number up together, not a single policy."
        ]
      },
      {
        "heading": "Which milestones did the 300,000 goal pass?",
        "paragraphs": [
          "Growth was fast enough that the government conceded the goal was no longer a numbers problem. These are the milestones published by the Ministry of Education."
        ],
        "table": {
          "head": [
            "Milestone",
            "International students"
          ],
          "rows": [
            [
              "2023",
              "About 182,000"
            ],
            [
              "Target set for 2027",
              "300,000"
            ],
            [
              "Actual figure in 2026",
              "307,464"
            ],
            [
              "Growth against 2023",
              "Nearly 70 percent"
            ]
          ]
        }
      },
      {
        "heading": "What does the new policy contain?",
        "paragraphs": [
          "The ministry frames it as a move from attracting volume to protecting students and raising teaching quality. The first pillar is a **standard contract** between universities and recruitment agencies, due in October 2026, requiring both sides to give accurate information on programmes, tuition and work rights.",
          "The second is tuition refunds. When a visa is refused, the university must return the money directly to an account in the student's name, and the ministry plans to amend the Higher Education Act to make that binding."
        ],
        "items": [
          "- A standard contract with recruitment agencies, banning false and exaggerated advertising.",
          "- Tuition refunds to the student's own account when a visa is refused.",
          "- From the 2029-2032 **IEQAS** cycle, some quality indicators become mandatory.",
          "- Raising the share of international students meeting Korean or English standards from 40 percent in 2026 to 60 percent by 2030.",
          "- Universities that fail accreditation or are financially distressed for two years go into the lowest category, restricting visas for new students."
        ]
      },
      {
        "heading": "What changes for Vietnamese students?",
        "paragraphs": [
          "The clearest change is the language threshold. Lifting the share of students meeting language standards to 60 percent by 2030 means universities will struggle to admit students with no TOPIK, especially in Korean-taught programmes. Reaching TOPIK level 3 before applying is therefore worth more than learning Korean after enrolment.",
          "The second change is contracts and refunds. If you apply through an agency, ask for a written document stating tuition, refund conditions and programme commitments. Since 2026 TOPIK scores are also accepted in Vietnamese university admissions, so a TOPIK result now carries value at both ends."
        ]
      },
      {
        "heading": "What concerns remain?",
        "paragraphs": [
          "Academics argue the government set a quota without preparing the resources. Professor Jun Hyun Hong, a former adviser to the programme, told Times Higher Education that the approach is industrial, looking at numbers while ignoring teaching quality and how well students integrate.",
          "Infrastructure is the second weak point. The 300,000 target is met, but dormitory beds have not grown with it, and about 56,000 international students in Seoul still rent privately. If quality and housing do not catch up, they will drag the policy's reputation down."
        ]
      }
    ],
    "faq": [
      {
        "q": "What was Korea's international student target and when was it met?",
        "a": "The target was 300,000 students by 2027 under the Study Korea 300K strategy. Korea reached 307,464 in 2026, a year early and nearly 70 percent above the roughly 182,000 recorded in 2023. Because it was met early, the government moved to a second phase focused on quality."
      },
      {
        "q": "Does the new policy make things harder without Korean?",
        "a": "Yes, mainly for Korean-taught programmes. The ministry aims to raise the share of international students meeting Korean or English standards from 40 to 60 percent by 2030, and universities must select on that indicator to keep IEQAS certification. Learning Korean before you leave is the safest route."
      },
      {
        "q": "Do you get a tuition refund if your visa is refused?",
        "a": "Under the ministry's plan, the university must refund tuition directly to an account in the student's name when a visa is refused, and the rule will be written into the standard contract with recruitment agencies. This is a policy being rolled out, so read each university's actual terms."
      }
    ]
  },
  "quan-he-viet-han-2026": {
    "title": "Vietnam-Korea ties in 2026: $100bn trade and what it means for learners",
    "description": "Vietnam-Korea trade reached $89.5bn in 2025 with $98.9bn of cumulative investment. In 2026 both sides hit $100bn and agreed a new industrial plan.",
    "sections": [
      {
        "heading": "What stands out in Vietnam-Korea relations in 2026?",
        "paragraphs": [
          "The two countries have just passed **$100 billion** in both two-way trade and cumulative investment, according to Korea's Ministry of Trade, Industry and Resources. Korea is Vietnam's largest foreign investor, its third-largest trading partner and its third-largest labour market. That is a record on both measures.",
          "2026 is also the run-up to the 35th anniversary of diplomatic relations in 2027. Both sides are using that date to push medium and long-term industrial cooperation rather than only exchanging goods."
        ]
      },
      {
        "heading": "The key economic figures",
        "paragraphs": [
          "The figures below come from remarks by the Vietnamese Prime Minister at the Vietnam-Korea economic forum in April 2026 and from the Korean industry ministry's November 2026 release. The two sources agree on the $100 billion mark, so it is safe to use as a reference point.",
          "One point worth noting is that trade has moved closer to balance as Vietnamese exports to Korea grew, but Korea still runs a large surplus and its investment remains concentrated in manufacturing, electronics and energy. Job opportunities therefore follow sectors, not the headline total."
        ],
        "table": {
          "head": [
            "Indicator",
            "Figure"
          ],
          "rows": [
            [
              "Two-way trade in 2025",
              "$89.5 billion"
            ],
            [
              "Cumulative Korean investment in Vietnam (Mar 2026)",
              "$98.9 billion, 10,447 projects"
            ],
            [
              "Milestone recorded during 2026",
              "$100bn trade and $100bn cumulative investment"
            ],
            [
              "Korea's position in Vietnam",
              "Top investor, third-largest trading partner"
            ],
            [
              "Diplomatic anniversary",
              "35 years in 2027"
            ]
          ]
        }
      },
      {
        "heading": "Beyond footwear and electronics, what is on the table?",
        "paragraphs": [
          "The 2027-2030 industrial cooperation plan proposed by Korea focuses on electronics, shipbuilding, steel, materials and components, and energy equipment. These are sectors that need engineers and technicians who read Korean, not only assembly workers.",
          "The two sides also discussed nuclear power, specifically the **Ninh Thuan 2** project after Vietnam ended cooperation with Japan on it. Korea presented experience from projects in the UAE and the Czech Republic, along with a commitment to train local staff."
        ]
      },
      {
        "heading": "Is the E-9 labour route still wide open?",
        "paragraphs": [
          "Not as wide as in 2023-2024. The number of foreign workers under the employment permit system (E-9 visa) hit a record 287,424 as of July 2026, but the quota for new arrivals fell from 165,000 in 2024 to 130,000 in 2025 and about 80,000 in 2026.",
          "The structure is also skewed: 80 percent of **E-9** workers are in manufacturing and only 0.5 percent in services, where just 59 percent of applications are approved despite labour shortages. For Vietnamese applicants, manufacturing competition will be tougher, while services stay hard to enter because of housing and company paperwork."
        ]
      },
      {
        "heading": "Education and Korean language: a widening advantage",
        "paragraphs": [
          "Korean has been an official school subject in Vietnam since 2021, and from 2026 TOPIK scores are formally accepted in Vietnamese university admissions. According to Korea's Ministry of Education, candidates with TOPIK level 3 or above are exempt from one elective in the graduation exam and have their score converted for admission.",
          "In the other direction, Vietnam is one of Korea's largest sources of international students within the 307,464 total in 2026. Korean therefore pays twice: it works for university admission at home and as the entry requirement for study and work in Korea."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is the current Vietnam-Korea trade value?",
        "a": "Two-way trade reached $89.5 billion in 2025, according to figures presented at the Vietnam-Korea economic forum in April 2026. During 2026, Korea's industry ministry recorded that both trade and cumulative Korean investment in Vietnam had passed the $100 billion mark."
      },
      {
        "q": "Is the E-9 visa harder to get in 2026?",
        "a": "Yes, compared with earlier years. The new-arrival quota fell from 165,000 in 2024 to 130,000 in 2025 and about 80,000 in 2026, while the number of E-9 workers already in Korea reached a record 287,424. Competition is concentrated in manufacturing, which employs 80 percent of them."
      },
      {
        "q": "Are TOPIK scores accepted for university admission in Vietnam?",
        "a": "Yes, from 2026. Vietnam's Ministry of Education and Training allows TOPIK scores in admissions, and according to Korea's Ministry of Education, candidates at TOPIK level 3 or above are exempt from one elective in the high school graduation exam and have the score converted for university admission."
      }
    ]
  },
  "kpop-concert-tai-viet-nam": {
    "title": "K-pop in Vietnam: the concert boom and what it offers Korean learners",
    "description": "BIGBANG drew nearly 90,000 fans to My Dinh over two nights and Hanoi flight bookings jumped 74 percent. The boom is a free Korean lesson if used well.",
    "sections": [
      {
        "heading": "Why is a K-pop concert a Korean language lesson?",
        "paragraphs": [
          "Because every concert is a live listening session shared with tens of thousands of people. When BIGBANG played two nights at My Dinh National Stadium on 24 and 25 October 2026, organisers reported about **90,000 spectators**, most of them singing Korean lyrics they never studied in a classroom.",
          "A concert also brings a very specific vocabulary: **booking tickets, queueing, buying merchandise**, cheering. These are words you can use immediately, unlike the vocabulary in a TOPIK paper. Many learners pick up pronunciation and intonation before they ever open a textbook."
        ]
      },
      {
        "heading": "How large is the concert wave?",
        "paragraphs": [
          "This is no longer a one-off event. Trip.com data showed flight bookings to Hanoi for 23-26 October 2026 up **74 percent** year on year, with passenger volume up 76 percent. After presales opened on 14 August, flight and hotel bookings ran six times the normal daily level.",
          "Korea's Chosun Daily described Vietnam as an increasingly important market for K-pop performances in Southeast Asia, citing fast sell-outs, demand for official merchandise and multi-generational audiences. For Korean learners, that signals demand for interpreters, event assistants and local staff at entertainment companies."
        ],
        "table": {
          "head": [
            "Indicator",
            "Figure"
          ],
          "rows": [
            [
              "Audience over two BIGBANG nights at My Dinh",
              "About 90,000"
            ],
            [
              "Hanoi flight bookings, 23-26 Oct 2026",
              "Up 74 percent year on year"
            ],
            [
              "Passengers arriving in Hanoi in the same window",
              "Up 76 percent"
            ],
            [
              "Bookings after presales opened on 14 August",
              "Six times the daily average"
            ]
          ]
        }
      },
      {
        "heading": "Korean vocabulary for going to a concert",
        "paragraphs": [
          "Learning whole phrases sticks faster than learning single words. These are the phrases you meet from buying a ticket to leaving the venue, with meaning and real usage.",
          "One tip: reading romanisation in Vietnamese or English will get the final consonants wrong. Listen to a dictionary recording and repeat it, especially for words ending in a final consonant such as 응원봉 or 입장."
        ],
        "table": {
          "head": [
            "Korean",
            "Meaning",
            "When to use it"
          ],
          "rows": [
            [
              "콘서트",
              "concert",
              "Buying tickets, asking about dates"
            ],
            [
              "티켓팅",
              "ticket hunting",
              "Talking about sales opening or selling out"
            ],
            [
              "응원봉",
              "light stick",
              "Buying one, asking about batteries"
            ],
            [
              "암표",
              "scalped ticket",
              "Warning someone buying resale tickets"
            ],
            [
              "입장",
              "entry",
              "Queueing, ticket checks"
            ],
            [
              "굿즈",
              "official merchandise",
              "Buying shirts, albums, light sticks"
            ],
            [
              "응원법",
              "fan chant",
              "Learning before the show"
            ]
          ]
        }
      },
      {
        "heading": "How do you learn Korean from concerts effectively?",
        "paragraphs": [
          "Do not try to translate a whole song. Pick one track, find the lyrics and a translation, then learn three to five phrases whose grammar you actually understand. Most K-pop lines are informal speech, so use them for listening and vocabulary, never as a model for TOPIK writing. If you want speed, pick a song with slow rap sections and clear lyrics."
        ],
        "items": [
          "- Listen to the live version first, then read the lyrics to check.",
          "- Note the phrases repeated in the chorus; they are usually simple patterns.",
          "- Learn song titles in Korean, since you will need them to search.",
          "- Do not memorise the whole song: three usable phrases beat thirty you only recognise."
        ]
      },
      {
        "heading": "What should you watch out for at a concert in Vietnam?",
        "paragraphs": [
          "Scalped tickets (**암표**) are the biggest risk when big shows sell out fast. Transferred tickets that cannot be verified are often blocked at the gate, and organisers may refuse entry without a refund.",
          "On language, do not hesitate to talk to Korean fans or Vietnamese learners. A short greeting or a question about a favourite song is the lowest-pressure speaking practice you will find in Hanoi or Ho Chi Minh City. In Hanoi, the area around My Dinh has plenty of cafes run by Korean fans, which makes conversation easy."
        ]
      }
    ],
    "faq": [
      {
        "q": "Are K-pop concerts frequent in Vietnam?",
        "a": "More and more, especially in Hanoi and Ho Chi Minh City. In 2026 BIGBANG played two nights at My Dinh Stadium to about 90,000 people, alongside shows by other Korean acts. Rising frequency also raises demand for Korean-speaking staff in event organisation and interpretation."
      },
      {
        "q": "Can you go without knowing Korean?",
        "a": "Yes. Most K-pop concerts in Vietnam provide screens and an MC speaking Vietnamese or English. Still, knowing phrases such as 입장, 응원봉 or 굿즈 helps you queue, buy merchandise and follow what artists say between songs."
      },
      {
        "q": "Is learning Korean from song lyrics a good idea?",
        "a": "Good for listening and vocabulary, poor for written grammar. Lyrics rely on informal speech, contractions and emotional wording, so copying them for TOPIK can produce the wrong register. Treat lyrics as listening material and learn grammar from a textbook."
      }
    ]
  },
  "am-thuc-han-quoc-pho-bien-viet-nam": {
    "title": "Korean food in Vietnam: why it spread and the vocabulary you need",
    "description": "From cold noodles in Tan Binh to instant noodles in supermarkets, Korean food is now routine in Vietnam. Here is the context and the vocabulary to go with it.",
    "sections": [
      {
        "heading": "Why is Korean food so popular in Vietnam?",
        "paragraphs": [
          "Three things combine: moderate prices, a spiciness close to Vietnamese taste, and the presence of Korean film and music. Korean instant noodles, chilli paste and seaweed entered Vietnamese supermarkets long ago, so Korean food is no longer niche. Korean restaurants are now ordinary, not special-occasion places.",
          "Behind that sits an industrial base. Korean food groups built factories in Vietnam not only to sell to Vietnamese consumers but to export across Southeast Asia, which changed both prices and availability compared with a decade ago."
        ]
      },
      {
        "heading": "How much have Korean food companies invested in Vietnam?",
        "paragraphs": [
          "Daesang spent 30 billion won expanding its Vietnam plant and now runs four factories there, with revenue of 201.6 billion won, double the level five years earlier. Paldo completed a second plant near Tay Ninh, and its Vietnamese subsidiary posted 79.7 billion won in 2023, up 17.4 percent.",
          "Orion, best known for Choco Pie, recorded **475.5 billion won** of revenue in Vietnam in 2023, up 62.8 percent on 2020. Ottogi has two plants in Bac Ninh and Binh Duong, while Hite Jinro is building its first overseas soju plant in Thai Binh, due for completion in 2026. That also explains why Korean kimchi and noodles cost less in Vietnam than in much of the region."
        ]
      },
      {
        "heading": "Korean food vocabulary you will actually use",
        "paragraphs": [
          "Knowing dish names in Korean helps you order correctly in Korean restaurants in Vietnam and read menus in Korea. All the words below are native Korean, not Sino-Korean, so they are easy to remember.",
          "One note on usage: **분식** means a Korean-style snack restaurant, not snacks in general. **반찬** means side dishes served with a meal, often refilled free."
        ],
        "table": {
          "head": [
            "Korean",
            "Meaning",
            "Note"
          ],
          "rows": [
            [
              "김치",
              "kimchi",
              "Fermented, with many regional types"
            ],
            [
              "떡볶이",
              "spicy rice cakes",
              "The staple of a 분식 shop"
            ],
            [
              "라면",
              "instant noodles",
              "Different from noodles cooked at home"
            ],
            [
              "냉면",
              "cold noodles",
              "Served with iced broth in summer"
            ],
            [
              "비빔밥",
              "mixed rice",
              "Mix as you eat, not all at once"
            ],
            [
              "갈비",
              "grilled ribs",
              "Often wrapped in lettuce or perilla leaves"
            ],
            [
              "반찬",
              "side dishes",
              "Served with the meal, often refilled"
            ]
          ]
        }
      },
      {
        "heading": "What is in Saigon's Korean district?",
        "paragraphs": [
          "The area around Thang Long, Truong Son, Hau Giang and Tan Son Hoa streets in Tan Binh district is regarded as Ho Chi Minh City's Korean town, with markets, restaurants and shops run by Korean residents. It is the easiest place to find cold noodles, mixed rice and grilled ribs done properly. At weekends the area gets busier as Vietnamese-Korean families and Korean students come to eat.",
          "What is interesting is that these dishes are seasonal in Korea, cold noodles being a summer food, yet they sell year-round in Saigon because of the heat. It is a clear example of food migrating and adapting to a new place."
        ]
      },
      {
        "heading": "How do you order like a local?",
        "paragraphs": [
          "These few phrases are enough to order in a Korean restaurant without opening a translation app. All are in polite form, usable with older serving staff. Staff often answer in short Korean phrases, which makes it real listening practice."
        ],
        "items": [
          "- 이거 주세요: this one, please.",
          "- 덜 맵게 해주세요: make it less spicy, please.",
          "- 반찬 더 주세요: more side dishes, please.",
          "- 포장해 주세요: please pack it to take away.",
          "- 계산해 주세요: the bill, please."
        ]
      }
    ],
    "faq": [
      {
        "q": "Which Korean dishes are easiest for Vietnamese palates?",
        "a": "Bulgogi, bibimbap and Korean fried chicken are the easiest, because their sweet-savoury profile is close to Vietnamese taste and they are not aggressively spicy. If you are new, order 비빔밥 and ask for 덜 맵게, less spicy, before moving on to hotter dishes."
      },
      {
        "q": "What does 분식 mean?",
        "a": "분식 refers to Korean-style snack restaurants serving 떡볶이, 김밥, 라면 and 튀김, not snacks in general. When a Korean says they are going for 분식, they mean a cheap, quick light meal, usually near a school or a subway station."
      },
      {
        "q": "Why are cold noodles popular in Saigon?",
        "a": "Because of the climate. 냉면 is a summer dish in Korea, eaten with iced broth to cool down, so it suits the hot weather in Saigon and sells all year there. The Korean district in Tan Binh has the highest concentration of restaurants serving it."
      }
    ]
  },
  "kinh-te-han-quoc-2026-ky-thuat-so": {
    "title": "Korea's 2026 economy: AI, chips and what it means for foreign workers",
    "description": "Korea raised its 2026 growth forecast to 3 percent on AI chip demand, while the foreign labour quota shrank. What job seekers should know before applying.",
    "sections": [
      {
        "heading": "How fast is Korea's economy growing in 2026?",
        "paragraphs": [
          "The government raised its real GDP growth forecast for 2026 from 2 percent to **3 percent**, citing **semiconductor exports** serving global artificial intelligence demand. Nominal GDP is forecast to grow 12.3 percent, the fastest since 1996, with average inflation around 2.6 percent.",
          "That is above the 2.6 percent projected by both the OECD and the IMF. The government also concedes that Korea's potential growth is falling, from 1.85 percent in 2025 to about 1.66 percent in 2026 according to the OECD, so the picture is not uniformly bright."
        ]
      },
      {
        "heading": "The three pillars of the growth plan",
        "paragraphs": [
          "The second-half 2026 strategy concentrates money in three areas: semiconductors, physical AI and AI data centres, sited in the Jeolla and Chungcheong provinces with major investment from Samsung Electronics and SK hynix. A new fund will channel windfall corporate tax revenue into long-term investment.",
          "On jobs, the target is more than **200,000 positions for young people by 2030**, split between 100,000 private-sector roles in new industries and 100,000 public-sector roles tied to strategic sectors. These are government targets, not commitments from companies."
        ],
        "table": {
          "head": [
            "2026 indicator",
            "Figure"
          ],
          "rows": [
            [
              "Real GDP growth",
              "3 percent"
            ],
            [
              "Nominal GDP",
              "Up 12.3 percent"
            ],
            [
              "Average inflation",
              "About 2.6 percent"
            ],
            [
              "Potential growth (OECD)",
              "About 1.66 percent"
            ],
            [
              "Youth jobs targeted by 2030",
              "More than 200,000"
            ]
          ]
        }
      },
      {
        "heading": "How are jobs for foreign workers changing?",
        "paragraphs": [
          "While the economy grows on chips, the general-labour door is narrowing. The **number of E-9 workers** reached a record 287,424 as of July 2026, but the new-arrival quota fell from 165,000 in 2024 to 130,000 in 2025 and about 80,000 in 2026.",
          "The structure is also skewed: 80 percent of E-9 workers are in manufacturing, 11.8 percent in agriculture, 5.4 percent in fishing and only 0.5 percent in services. Services are short of staff yet only 59 percent of applications are approved, usually because of housing conditions or company paperwork."
        ]
      },
      {
        "heading": "Where is the opportunity if you speak Korean?",
        "paragraphs": [
          "It shifts toward technical roles: equipment operation, quality inspection, and maintenance of semiconductor lines and data centres. These are jobs where employers need people who can read Korean technical documentation, not only follow instructions.",
          "Beyond E-9, skilled-worker and points-based visas for graduates of Korean universities remain a longer but more stable path. The common requirement is still TOPIK plus a recognised qualification, so investment in Korean compounds over time."
        ],
        "items": [
          "- Learn sector vocabulary: 반도체, 공정, 설비, 유지보수.",
          "- Reach TOPIK level 3 before applying for E-9 or a skilled-worker programme.",
          "- Track the annual E-9 quota, since the number swings widely between years.",
          "- Prepare proof of housing, a common reason service-sector applications are rejected."
        ]
      },
      {
        "heading": "What risks should you plan for?",
        "paragraphs": [
          "Three percent growth depends on one industry. If AI chip demand stalls, exports and supply-chain jobs feel it first, while the domestic economy stays weak. The government itself notes widening gaps between IT and non-IT sectors and between the capital region and the provinces.",
          "For foreign workers, the result is that stable jobs cluster in specific industrial zones while living costs in Seoul keep rising. Choosing where to live and what to study based on where investment is going is more practical than choosing by university ranking."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is driving Korea's 2026 growth?",
        "a": "Mainly semiconductor exports serving global AI chip demand. The government raised its growth forecast from 2 to 3 percent and expects nominal GDP to grow 12.3 percent, the fastest since 1996. That is above the 2.6 percent projected by the OECD and the IMF for the same year."
      },
      {
        "q": "Should you apply for an E-9 visa in 2026?",
        "a": "You can, but competition is higher. The new-arrival quota fell to about 80,000 in 2026, far below 165,000 in 2024, while the number of E-9 workers already in Korea reached 287,424. A strong Korean language score and a real trade skill now make a clear difference."
      },
      {
        "q": "Which sectors hire foreign workers most easily?",
        "a": "Manufacturing remains the largest, employing 80 percent of E-9 workers, especially in industrial zones near Seoul, Chungcheong and Jeolla where new chip investment is landing. Services are short of staff but approve only 59 percent of applications, so entry is harder despite real demand."
      }
    ]
  },
  "korean-language-test-o-viet-nam": {
    "title": "Korean language tests in Vietnam: how TOPIK, EPS-TOPIK and SKA differ",
    "description": "TOPIK, EPS-TOPIK and SKA all run test sessions in Vietnam, but different bodies run them, for different purposes and on different schedules.",
    "sections": [
      {
        "heading": "Which Korean tests are held in Vietnam?",
        "paragraphs": [
          "Three tests matter for most learners. **TOPIK** is run by Korea's National Institute for International Education and is used for study and job applications. **EPS-TOPIK** is run by the Human Resources Development Service of Korea and exists only to select general workers for the E-9 visa. **SKA** is run by the King Sejong Institute Foundation and is used in admissions at some universities."
        ],
        "table": {
          "head": [
            "Test",
            "Organiser",
            "Used for",
            "Register at"
          ],
          "rows": [
            [
              "TOPIK",
              "NIIED (Korea)",
              "Study, admissions, jobs",
              "topik.go.kr and the local centre"
            ],
            [
              "EPS-TOPIK",
              "HRD Korea",
              "Selecting E-9 workers",
              "epstopik.hrdkorea.or.kr"
            ],
            [
              "SKA",
              "King Sejong Institute Foundation",
              "Admissions, level checks",
              "ska.ksif.or.kr"
            ]
          ]
        }
      },
      {
        "heading": "TOPIK: 2026 schedule and fees",
        "paragraphs": [
          "2026 has six paper-based TOPIK sessions. Session 105 falls on 12 April, 106 on 17 May, 107 on 5 July, 108 on 18 October and 109 on 15 November. Some Asian centres test a day off the Korean date, so check the local organiser's calendar.",
          "Korea's Ministry of Education lists 40,000 won for TOPIK I and 55,000 won for TOPIK II on paper. The internet-based version costs 70,000 and 95,000 won, and the speaking test 80,000 won. In Vietnam the local organiser charges in dong at its own rate each session."
        ]
      },
      {
        "heading": "How EPS-TOPIK differs from TOPIK",
        "paragraphs": [
          "EPS-TOPIK has no six-level scale. It tests Korean plus basic knowledge of Korea, and the score ranks you inside a recruitment round for one industry. You cannot pick a date: you enter the round that HRD Korea announces for your country and sector.",
          "In 2026, for instance, the points-based forestry round in Da Nang took registrations from 23 to 27 March and tested on 14 May. Schedules shift by industry and round, so watch the EPS-TOPIK site rather than waiting for a fixed calendar."
        ]
      },
      {
        "heading": "Is SKA worth sitting?",
        "paragraphs": [
          "SKA is banded by ability and is now accepted in admissions by a list of Korean universities; on the Vietnamese side the University of Social Sciences and Humanities in Ho Chi Minh City appears among them. Three rounds run in 2026: 14 March, 6 June and 5 September, at King Sejong centres and official sites.",
          "Its strength is frequency and lighter paperwork. Its weakness is narrow recognition, mostly inside schools that signed an agreement. If you need a certificate for a visa or a job, TOPIK remains the safer bet."
        ]
      },
      {
        "heading": "Which test should you pick?",
        "paragraphs": [
          "Choose by goal, not by how hard a test feels:"
        ],
        "items": [
          "- Study, scholarships, professional jobs: sit **TOPIK**, aiming at level 3 for university entry and level 4 for many majors.",
          "- General work on an E-9 visa: only EPS-TOPIK counts, and a high TOPIK score cannot replace it.",
          "- Studying at a King Sejong centre or targeting a school with an SKA agreement: sit SKA to save waiting time.",
          "- Need a score fast: pick an IBT session, which returns results in about three weeks instead of six or seven."
        ]
      }
    ],
    "faq": [
      {
        "q": "Can TOPIK and EPS-TOPIK substitute for each other?",
        "a": "No. They serve different purposes. TOPIK measures academic Korean and is used for study and professional jobs. EPS-TOPIK exists only inside the employment permit system for general workers. A high TOPIK score does not let you skip EPS-TOPIK for an E-9 visa, and the reverse is also true."
      },
      {
        "q": "Where do you register for TOPIK in Vietnam?",
        "a": "IIG Vietnam runs TOPIK in the country. You register online for each announced session, upload a photo that meets the format rules and pay in dong. Dates and fees are published per session by the organiser, not at the Korean list price."
      },
      {
        "q": "How long until TOPIK results come out?",
        "a": "Paper results usually appear six to seven weeks after the test, following the dates in NIIED's annual plan. The internet-based test takes about three weeks. Certificates stay valid for two years, so work backwards from your deadline instead of testing at the last minute."
      }
    ]
  },
  "du-hoc-han-quoc-sau-topik-mien-thi": {
    "title": "What does a TOPIK certificate actually exempt you from in Vietnamese university admissions?",
    "description": "From 2026 language certificates can only convert to subject scores or add up to 1.5 bonus points. How TOPIK counts, who accepts it and what people get wrong.",
    "sections": [
      {
        "heading": "Can TOPIK be used in Vietnamese university admissions?",
        "paragraphs": [
          "Yes, but not as a replacement for an entire exam subject. Under Circular 06/2026, a language certificate can be used in only two ways: converted into the foreign language score inside an admission combination, or added as a bonus of at most 1.5 points. **TOPIK** sits in the group of certificates universities may consider.",
          "The key point: the ministry issues no common conversion table for TOPIK. Each university decides which level equals how many points, and some accept it only for Korean-related majors. So the right question is what your target school's admission plan says, not whether level 3 counts as an exemption."
        ]
      },
      {
        "heading": "The three ways TOPIK gets used",
        "paragraphs": [
          "These three routes do not stack freely. One school converts, another only adds bonus points, a third opens a separate track for certificate holders."
        ],
        "table": {
          "head": [
            "Route",
            "What it means",
            "Watch out"
          ],
          "rows": [
            [
              "Exemption from the high school exam",
              "Replaces the language paper in the graduation exam",
              "Not the same as university admission"
            ],
            [
              "Conversion to a subject score",
              "TOPIK becomes the language score in a combination",
              "Each school sets the rate"
            ],
            [
              "Bonus points",
              "Added on top of the admission total",
              "Capped at 1.5 points under the 2026 rules"
            ]
          ]
        }
      },
      {
        "heading": "What changed in the 2026 rules",
        "paragraphs": [
          "Many universities used to award large bonuses for language certificates, in places turning them into a near-guaranteed entry ticket. From 2026 the bonus is capped at 1.5 points and certificates may only be used in the two ways above, to narrow the gap between students who can afford language training and those who cannot.",
          "The system resolves this in your favour: if you sit the language paper and hold a certificate, it compares both and takes the higher result. You lose nothing by registering for the language paper while also preparing for TOPIK."
        ]
      },
      {
        "heading": "Which TOPIK level is enough?",
        "paragraphs": [
          "There is no national threshold, but in practice schools work along these lines:"
        ],
        "items": [
          "- **TOPIK 3**: the minimum most Korean-related majors will look at, and the usual threshold for the graduation exam exemption.",
          "- **TOPIK 4**: the safe level for Korean studies and Korean language majors, and an application condition at many schools.",
          "- **TOPIK 5-6**: mostly for bonus points or scholarships; few schools require it for entry.",
          "- If your target school publishes no TOPIK conversion, call its admissions office instead of borrowing another school's rule."
        ]
      },
      {
        "heading": "Two common mistakes",
        "paragraphs": [
          "The biggest mistake is reading the admission plan only after finishing TOPIK. Some schools accept it in one track only, others still require transcripts or another certificate. Read first so you know the level you need and whether extra subjects are required.",
          "The second is reading the exam exemption as an admission exemption. The graduation exemption only spares you the language paper in that exam; university admission still runs on the combination the school sets."
        ]
      }
    ],
    "faq": [
      {
        "q": "Does TOPIK 3 exempt you from the high school graduation exam?",
        "a": "Yes, if the certificate is on the ministry's recognised list and still valid. You declare it when registering for the graduation exam and tick the language exemption. The exemption covers only the language paper and does not change your university admission score."
      },
      {
        "q": "Is there a national TOPIK-to-score conversion table?",
        "a": "No. The ministry sets the principles; each university publishes its own conversion in its admission plan. The same TOPIK 4 might be worth 8 points at one school and a 0.5 bonus at another, so read the plan of the school you are applying to."
      },
      {
        "q": "Can an expired TOPIK certificate be used?",
        "a": "No. TOPIK certificates are valid for two years from the result date, and both universities and visa offices check it. If you tested in grade 11 and apply late in grade 12, the certificate may already have expired, so time your test against the deadline."
      }
    ]
  },
  "sinh-vien-quoc-te-o-han-doi-song": {
    "title": "International students in Korea: costs, community and discrimination",
    "description": "Over 314,000 international students study in Korea, the largest group Vietnamese. Real housing costs, support networks and how discrimination plays out.",
    "sections": [
      {
        "heading": "What is life like for international students now?",
        "paragraphs": [
          "Far more crowded than a few years ago. Korea's immigration service counted **314,397** foreign students as of February 2026, the first time above 310,000, with 238,905 enrolled in universities and graduate schools. Vietnamese students are the largest group at **115,131**.",
          "A bigger group means an easier community to find, but also stiffer competition for part-time jobs and housing. Most Vietnamese students are self-funded, so the cost question comes first."
        ]
      },
      {
        "heading": "What does a month cost?",
        "paragraphs": [
          "Housing is the largest and most volatile item. A July 2026 survey by a property platform found that a 33 square metre one-room near ten major Seoul universities averages 625,000 won in rent, plus 84,000 won in maintenance fees."
        ],
        "table": {
          "head": [
            "Item",
            "Reference figure",
            "Note"
          ],
          "rows": [
            [
              "One-room near a Seoul university",
              "625,000 won/month",
              "July 2026 survey, rent only"
            ],
            [
              "Maintenance fee",
              "84,000 won/month",
              "Same survey, up from 75,000 won"
            ],
            [
              "Deposit",
              "10 million won",
              "The common level in the survey"
            ],
            [
              "Public dormitory",
              "about 260,000 won/month",
              "Average rate, not every campus has one"
            ]
          ]
        }
      },
      {
        "heading": "Which communities actually help?",
        "paragraphs": [
          "The Vietnamese student association at your school is the first place to ask about housing, part-time work and visa paperwork. Local government foreign resident centres also run cheap or free Korean classes and offer legal advice.",
          "Do not live only inside the Vietnamese circle. Roommates, campus clubs and Korean classes are where your Korean improves fastest, and where job leads surface before they are posted online."
        ]
      },
      {
        "heading": "Discrimination: real, and how to handle it",
        "paragraphs": [
          "It is real, and pretending otherwise does not help. A 2024 survey of 144 international students in Daejeon found **52%** had experienced discrimination, over 40% of it on campus, mostly being left out of groups, switched to Korean behind their back, or treated differently because of nationality.",
          "Notably, 48% took no action and 78% said they had nobody to turn to. This is a local survey, not a national figure, but it exposes a real gap: students do not know where to complain. Every campus has an international student office, and serious cases can go to the National Human Rights Commission of Korea."
        ]
      },
      {
        "heading": "What to prepare before you fly",
        "paragraphs": [
          "Four things that make the first month far less brutal:"
        ],
        "items": [
          "- Budget for at least the first six months instead of relying on a job from week one.",
          "- Sort out proof of address and health insurance before enrolment; many schools ask at course registration.",
          "- Reach TOPIK 3 before leaving if you can; it unlocks more work hours and softens the language shock.",
          "- Never wire a housing deposit to someone you have not met, however good the photos look."
        ]
      }
    ],
    "faq": [
      {
        "q": "Can international students work part-time?",
        "a": "Yes, with a part-time work permit from the immigration office. Eligible D-2 students may work 10 to 25 hours a week depending on Korean level and degree stage, with more allowed at weekends and in vacations. Starting before approval is a violation and affects your next extension."
      },
      {
        "q": "Is Seoul much more expensive than provincial cities?",
        "a": "Clearly more, mostly because of housing. A one-room near a Seoul campus now runs past 600,000 won a month before maintenance, while a public dormitory is around 260,000 won. Smaller cities give you more space for the same money, but fewer part-time jobs, and the hourly minimum is identical."
      },
      {
        "q": "How do I tell whether a school supports international students well?",
        "a": "Look at the international office pages: how many staff speak Vietnamese or English, whether first-years are paired with senior mentors, whether housing search and visa advice are offered. Schools with a dedicated centre usually process paperwork faster than those that fold it into the academic affairs office."
      }
    ]
  },
  "muc-luong-toi-thieu-han-quoc": {
    "title": "Korea's minimum wage for 2026 and 2027, and how the monthly figure is calculated",
    "description": "Korea's minimum wage is 10,320 won an hour, rising to 10,700 won on 1 January 2027. How the 209-hour monthly figure works for part-time student jobs.",
    "sections": [
      {
        "heading": "What is Korea's minimum wage right now?",
        "paragraphs": [
          "The rate in force for 2026 is **10,320 won an hour**, up 290 won from 2025. That is 82,560 won for an eight-hour day and **2,156,880 won** for a 209-hour month. It applies to every workplace regardless of industry or size.",
          "From 1 January 2027 the rate becomes **10,700 won an hour**, up 380 won or 3.7%. The 209-hour monthly figure is **2,236,300 won**. The Ministry of Employment and Labour announced and gazetted it on 5 August 2026 after rejecting objections from unions and small business associations."
        ]
      },
      {
        "heading": "Why 209 hours a month?",
        "paragraphs": [
          "209 hours is not the time you spend at work. It is 40 hours a week times roughly 4.345 weeks, plus eight hours for the paid weekly rest day. In other words, the monthly minimum already includes **주휴수당**, the weekly holiday allowance you receive even though you do not work that day.",
          "Work a full 40-hour week and the floor is 2,156,880 won. Work less and you multiply actual hours by 10,320 won, then add the weekly holiday portion in proportion. Do not simply divide 2,156,880 across every schedule."
        ]
      },
      {
        "heading": "Hourly, daily and monthly rates",
        "paragraphs": [
          "Both rows come from the official rates; the daily and monthly figures use the same eight-hour and 209-hour formulas:"
        ],
        "table": {
          "head": [
            "Year",
            "Per hour",
            "Per 8-hour day",
            "Per 209-hour month"
          ],
          "rows": [
            [
              "2026",
              "10,320 won",
              "82,560 won",
              "2,156,880 won"
            ],
            [
              "2027",
              "10,700 won",
              "85,600 won",
              "2,236,300 won"
            ]
          ]
        }
      },
      {
        "heading": "How much can a working student earn?",
        "paragraphs": [
          "The minimum applies to student part-time work as well. Under the 2026 hour table, a D-2 undergraduate in years one or two with TOPIK 3 may work 25 hours on weekdays, or 30 with priority status; years three and four need TOPIK 4. Students below the language threshold get 10 hours.",
          "At 25 hours a week and 10,320 won an hour, gross pay lands near 1.1 million won a month. That covers part of your costs, not the whole degree, and any hour beyond your permit is a violation that puts your visa at risk."
        ]
      },
      {
        "heading": "What to do if you are paid below the floor",
        "paragraphs": [
          "Four steps, in this order:"
        ],
        "items": [
          "- Record your hours, pay slips and messages; this is the evidence that carries a complaint.",
          "- A contract term below the legal rate is void in that part, and the gap must still be paid under the Minimum Wage Act.",
          "- File through the labour ministry's online labour portal or visit the labour office covering your workplace.",
          "- Do not quit before collecting evidence; report first, then decide your next move."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is Korea's minimum wage for 2027?",
        "a": "10,700 won an hour, 3.7% above the 10,320 won rate for 2026. That is 2,236,300 won for a 209-hour month and 85,600 won for an eight-hour day. It applies from 1 January 2027 to every workplace, whatever the industry, size or type of employment."
      },
      {
        "q": "What does 20 hours a week pay?",
        "a": "About 1.07 million won a month at half of the 209-hour monthly rate. The real figure depends on your schedule, the weekly holiday allowance and deductions such as insurance, so ask for an itemised pay slip and check each line."
      },
      {
        "q": "What is 주휴수당 and is it mandatory?",
        "a": "It is the paid weekly rest day allowance. Anyone who works the required days in a week is treated as having worked the rest day and earns one extra day of ordinary wages. It is already baked into the 209-hour monthly minimum, so a full week is covered by the 2,156,880 won figure."
      }
    ]
  },
  "quyen-loi-lao-dong-han-quoc": {
    "title": "Basic labour rights in Korea: contract, leave, insurance and where to complain",
    "description": "The written contract, monthly pay, overtime rates, annual leave, severance and the four compulsory insurances that cover foreign workers in Korea.",
    "sections": [
      {
        "heading": "What are your rights before the first shift?",
        "paragraphs": [
          "The most basic right is a **written employment contract** stating pay, hours, rest days and workplace, handed to you before you start. The employer must pay wages at least once a month, in cash or by transfer, on the agreed date.",
          "These rights cover foreign workers too, including E-9 and H-2 visa holders. There is no lighter version of the law for foreigners: minimum wage, hour limits, overtime premiums and insurance all apply equally."
        ]
      },
      {
        "heading": "How pay and hours are calculated",
        "paragraphs": [
          "The standard is eight hours a day and 40 hours a week; anything beyond that is overtime and must be paid at a premium. The table shows legal minimums, which a company cannot quietly lower:"
        ],
        "table": {
          "head": [
            "Item",
            "Legal minimum"
          ],
          "rows": [
            [
              "Monthly pay",
              "At least once a month, on the agreed date"
            ],
            [
              "Overtime",
              "At least 50% on top of the ordinary hourly rate"
            ],
            [
              "Night work, 22:00 to 06:00",
              "At least 50% extra"
            ],
            [
              "Work on a rest day",
              "50% for the first eight hours, 100% beyond"
            ],
            [
              "Weekly rest day",
              "Paid if you work the required days that week"
            ]
          ]
        }
      },
      {
        "heading": "Leave and severance",
        "paragraphs": [
          "After a year of service you earn paid annual leave, with days rising by seniority, and unused days are paid out when you leave. Staff with less than a year still accrue leave month by month. Sick leave, parental leave and family-related leave sit under separate rules and do not eat into annual leave.",
          "When you resign, give the notice your contract sets, usually 30 days. After 12 months you qualify for **severance pay** of at least 30 days' average wages per year of service. For E-9 and H-2 workers this is normally paid through the departure insurance scheme the employer funds."
        ]
      },
      {
        "heading": "The four compulsory insurances",
        "paragraphs": [
          "They are the national pension, health insurance, industrial accident insurance and employment insurance. Worker and employer both contribute, and your share is deducted monthly. Industrial accident insurance is paid entirely by the employer, so a workplace injury is covered even if you have contributed nothing.",
          "Foreign workers also hold departure insurance and may claim pension refunds on leaving under bilateral agreements. Do not read the deductions as lost money: health insurance is what you actually use when ill, and hospital bills without it run several times higher."
        ]
      },
      {
        "heading": "Where to complain when rights are violated",
        "paragraphs": [
          "Four channels, all free and none requiring a lawyer:"
        ],
        "items": [
          "- Unpaid wages: file through the labour ministry's online portal or visit the labour office covering your workplace.",
          "- Passport withheld, assault or confinement: call 112 and inform immigration; holding your documents is prohibited.",
          "- Harassment or bullying at work: report internally first, then to the labour office, since a 2019 law obliges employers to investigate.",
          "- Free advice: foreign worker support centres and the state legal aid service."
        ]
      }
    ],
    "faq": [
      {
        "q": "Can I work without a written contract?",
        "a": "You should not, and for the employer it is a violation. A written contract states pay, hours, rest days and workplace, and must be given to the worker before work starts. Without one you are still protected by law, but proving the employment relationship in a wage or injury dispute becomes far harder."
      },
      {
        "q": "Can I refuse overtime?",
        "a": "In principle overtime requires agreement rather than a standing order. Contracts and workplace rules usually set an overtime framework, but being forced past the limits or paid without the premium is a violation. Record your actual hours and report to the labour office if the employer does not fix it."
      },
      {
        "q": "Is there a penalty for quitting before the contract ends?",
        "a": "You must give the notice period in your contract, usually 30 days, and put it in writing. Leaving properly carries no penalty, though you may lose benefits not yet vested. On an E-9 visa, quitting also triggers a workplace change procedure, so check with the labour authority before walking out."
      }
    ]
  },
  "van-hoa-cong-so-han-quoc": {
    "title": "Korean office culture: hours, 회식 dinners and talking to your boss",
    "description": "Real working hours, whether the 회식 team dinner is compulsory, how to address a manager, and what newcomers to Korean workplaces usually misread.",
    "sections": [
      {
        "heading": "What are working hours actually like?",
        "paragraphs": [
          "The legal standard is eight hours a day and 40 a week, with overtime paid at a premium. A typical **office day** runs 09:00 to 18:00 with an hour for lunch. At small companies and in manufacturing, overtime and Saturday mornings are still common.",
          "The hard part is not the rule but reading the room. People arrive a few minutes early, do not leave before the work is done, and notice whether the boss is still at the desk. **눈치**, roughly social radar, is a word you will hear a lot; it is situational awareness, not flattery."
        ]
      },
      {
        "heading": "What is 회식, and is it compulsory?",
        "paragraphs": [
          "**회식** is a team meal after work, usually with alcohol and often a second venue afterwards. Its purpose is to break the ice across departments, so newcomers are expected to attend and be introduced. The company normally picks up the bill on a corporate card rather than splitting it.",
          "That culture has shifted. Many companies now hold a single early dinner with no pressure to drink, and younger staff treat leaving before 9 pm as normal. Legally no rule obliges you to attend, and forcing attendance through threats or exclusion can count as workplace harassment."
        ]
      },
      {
        "heading": "Addressing and speaking to seniors",
        "paragraphs": [
          "These four situations are where newcomers slip most often:"
        ],
        "table": {
          "head": [
            "Situation",
            "What to do"
          ],
          "rows": [
            [
              "Addressing a manager",
              "Use the title plus 님, such as 과장님 or 부장님; never the bare name"
            ],
            [
              "Replying",
              "Use the polite endings -습니다 or -요, even when you are close"
            ],
            [
              "Accepting a task",
              "Say 네, 알겠습니다 instead of staying silent or just nodding"
            ],
            [
              "Not understanding",
              "Ask once, clearly, at that moment"
            ]
          ]
        }
      },
      {
        "heading": "Do and do not in your first months",
        "paragraphs": [
          "These hold in almost every company, from a five-person shop to a conglomerate:"
        ],
        "items": [
          "- Arrive ten minutes early in your first week; on time in Korea means early, not to the minute.",
          "- Questions about age or marital status usually set the social order rather than pry; a short answer is enough.",
          "- Do not decline work by going quiet; say plainly that you need more time or guidance.",
          "- Send a short status message after each task; silence reads as no progress."
        ]
      },
      {
        "heading": "Where the culture is heading",
        "paragraphs": [
          "The direction is less formality and fewer hours. Tech firms use English names, flexible hours and short meetings; traditional firms still weight titles and seniority. In an interview, ask directly about average finishing time and how often 회식 happens, because those two shape your daily life."
        ]
      }
    ],
    "faq": [
      {
        "q": "Will skipping 회식 hurt my standing?",
        "a": "Possibly, but far less than before. At many companies, attending the first round and leaving early is the safe middle path. If you have a clear reason, tell your direct manager in advance instead of simply not showing up, and do not make absence a habit in your first weeks."
      },
      {
        "q": "Will I be pressed to drink?",
        "a": "Less than before, and you may refuse. A short line that you cannot drink for health or driving reasons is enough, with a soft drink in hand. Pressure that affects your health or work can be treated as workplace harassment, especially when it repeats after you have declined."
      },
      {
        "q": "What should I call my manager?",
        "a": "Use the job title with 님, for example 과장님 for a section chief or 부장님 for a department head. Do not use the bare name, even if the person is younger than you. If you are unsure of a title, ask a colleague on day one; guessing wrong is read as ruder than asking."
      }
    ]
  },
  "thuc-tap-han-quoc": {
    "title": "Internships in Korea: where to find them, whether they pay, and how they become a job",
    "description": "Internships in Korea may or may not pay depending on the type. Where to look, which visa fits, and how an internship turns into a full contract.",
    "sections": [
      {
        "heading": "Are Korean internships paid?",
        "paragraphs": [
          "It depends on the type. If you are taken on as a worker with a contract, fixed hours and real duties, you fall under the **minimum wage**. If it is a credit-bearing placement run by your university with only a travel stipend, it is not treated as an employment relationship.",
          "A third type is the graduate internship, usually three to six months. It is paid hourly or monthly and counted as work experience when you apply for a permanent role."
        ]
      },
      {
        "heading": "Where do you find one?",
        "paragraphs": [
          "Four sources, in the order worth trying:"
        ],
        "items": [
          "- Your university's internship centre (**현장실습지원센터**), which holds a list of partner companies and can convert the placement into credits.",
          "- Big job boards such as 잡코리아, 사람인 and 링커리어, filtered on 인턴 and 체험형 인턴.",
          "- City and local government programmes, such as Seoul's internship tracks for international students, which open in rounds and usually include a stipend.",
          "- Referrals from professors, senior students or clubs, which in Korea outperform cold applications."
        ]
      },
      {
        "heading": "Which visa fits which internship?",
        "paragraphs": [
          "Picking the wrong visa is the costliest mistake, because it affects your next extension, not just the current fine:"
        ],
        "table": {
          "head": [
            "Internship type",
            "Visa",
            "Note"
          ],
          "rows": [
            [
              "Vacation internship, D-2 student",
              "D-2 with a work permit",
              "Get approval before day one"
            ],
            [
              "Post-graduation internship, degree holder",
              "D-10-1",
              "Up to one year per company"
            ],
            [
              "High-tech internship, STEM degree",
              "D-10-3",
              "Age and field limits apply"
            ],
            [
              "Internship converting to a permanent role",
              "E-7",
              "Switch visa before your first working day"
            ]
          ]
        }
      },
      {
        "heading": "How does an internship become a job?",
        "paragraphs": [
          "The usual route is a permanent offer followed by a switch to **E-7**, the visa for contracted professional workers. The employer must show the role needs specialist skills, and you must meet the degree, experience or Korean-language requirements.",
          "So in your first month, ask your manager whether the role can convert and on what conditions. If the answer is no, you are trading time for experience, so plan your visa timeline before it runs out."
        ]
      },
      {
        "heading": "Three things people miss",
        "paragraphs": [
          "Do not sign papers labelled internship while doing full-time staff work unpaid. If you work staff hours, labour law applies to you even when the contract says internship. Keep your schedule and job description as evidence."
        ]
      }
    ],
    "faq": [
      {
        "q": "Are unpaid internships legal in Korea?",
        "a": "Yes, but only for placements tied to a study programme, carrying credits and not forming an hourly employment relationship. If you work staff hours, report to a supervisor and take regular assignments, it is employment in substance and must pay at least the minimum wage."
      },
      {
        "q": "Can a D-2 student do an internship?",
        "a": "Yes, usually during vacations and within your permitted part-time hours. You need a work permit from the immigration office, requested before you start, and the role should relate to your major. Starting before approval counts as unauthorised work."
      },
      {
        "q": "Does an internship count towards long-term residency?",
        "a": "Possibly, but not automatically. Korean work experience earns points for some visas and for the points-based residency route, provided the company confirms it. Ask for an employment certificate before the internship ends, since reaching the company later is harder."
      }
    ]
  },
  "tim-viec-o-han-d10": {
    "title": "Job hunting in Korea on a D-10 visa: eligibility, duration and how to apply",
    "description": "The D-10 visa lets you stay in Korea to job hunt, intern and prepare a startup, for up to three years since 2025. Rules, documents and limits.",
    "sections": [
      {
        "heading": "What is the D-10 visa?",
        "paragraphs": [
          "**D-10** is a job-seeking visa that lets you stay in Korea legally while looking for work, interning and preparing a startup. It is not a work visa: you cannot sign a full-time contract and start employment on D-10. It is a bridge, not a destination.",
          "Once you have an offer, switch to an E-series visa, usually E-7, before your first working day. Working while still on D-10 counts as activity outside your status and directly damages your next application."
        ]
      },
      {
        "heading": "What are the requirements?",
        "paragraphs": [
          "There are four sub-codes; pick by your situation. All require a bachelor's degree or higher and a job target inside the professional E-1 to E-7 categories:"
        ],
        "table": {
          "head": [
            "Code",
            "For",
            "Main condition"
          ],
          "rows": [
            [
              "D-10-1",
              "General job seekers",
              "At least 60 of 190 points, with 20 in the basic items"
            ],
            [
              "D-10-2",
              "Preparing a tech startup",
              "Enrolled in OASIS, aiming at the D-8-4 visa"
            ],
            [
              "D-10-3",
              "High-tech internship",
              "STEM degree, with age and field limits"
            ],
            [
              "D-10-T",
              "Top talent",
              "Master's or doctorate from a top-100 university"
            ]
          ]
        }
      },
      {
        "heading": "How long can you stay?",
        "paragraphs": [
          "The first grant is six months. Since 29 October 2025 the total ceiling is **three years**, up from two, and each renewal covers one year instead of six months. Internship time at a single company rose to one year, and the overall internship cap was removed.",
          "D-2 holders already in Korea are exempt from the points test and from proof of funds on their first switch to D-10. If you have left the country, apply within one year of graduation to keep that exemption."
        ]
      },
      {
        "heading": "Documents and filing",
        "paragraphs": [
          "The basic file contains:"
        ],
        "items": [
          "- A job-search plan naming the sector, target employers and your timeline.",
          "- Your degree or graduation certificate; Korean degrees are usually verified automatically.",
          "- A TOPIK or KIIP certificate if you have one, since it earns points.",
          "- Proof of funds, unless you qualify for the D-2 conversion exemption."
        ]
      },
      {
        "heading": "Can you work while on D-10?",
        "paragraphs": [
          "Not full time. You may intern within your sub-code's time limit, take permitted short-term work and prepare a startup. Any paid arrangement is judged by your **status of residence**, not by what the contract calls it.",
          "One detail people miss: D-10 is excluded from the visa issuance confirmation issued in Korea, so you apply directly at a Korean embassy or consulate. If you are already in Korea, you file a change of status through the immigration e-services portal."
        ]
      }
    ],
    "faq": [
      {
        "q": "Can I work part time on a D-10 visa?",
        "a": "Only within what your permit states, usually an internship or short-term work in your field. Full-time or regular paid work on D-10 is a violation, even if the company calls it a probation period. Once you have a permanent contract, switch to E-7 before your first day."
      },
      {
        "q": "How long does a D-10 application take?",
        "a": "Processing time varies by office and season, typically a few weeks with a complete file. What matters is filing before your current visa expires, since a late filing counts as overstay and may force a fresh application from abroad. Prepare one to two months before graduation."
      },
      {
        "q": "How is D-10 different from D-2?",
        "a": "D-2 is a study visa tied to a school and programme with capped working hours. D-10 is a job-seeking visa with no enrolment requirement, allowing internships and full-time searching but not employment. Moving from D-2 to D-10 is the required step if you want to stay after graduation."
      }
    ]
  },
  "visa-e7-4-viec-lam-ky-nang": {
    "title": "E-7-4 visa: requirements, points and the route from D-2, D-10",
    "description": "The E-7-4 skilled worker visa for E-9, E-10 and H-2 workers after four years in Korea: requirements, the 300-point table and the real route from D-2 or D-10.",
    "sections": [
      {
        "heading": "What is the E-7-4 visa?",
        "paragraphs": [
          "E-7-4 is a **skilled worker visa** (숙련기능인력) issued by Korea's Ministry of Justice to foreigners who have worked in Korea for years on E-9, E-10 or H-2 status. It is a **change of status inside Korea**, not a new visa from abroad. Each grant lasts up to two years and can be extended while you keep meeting the conditions.",
          "The big difference from E-9 is that there is no lifetime cap on stay, you can bring a spouse and children, and you have a long-term path to F-2 and later F-5. In exchange, you must prove income, Korean ability and standing with the company you actually work for."
        ]
      },
      {
        "heading": "Who can switch to E-7-4?",
        "paragraphs": [
          "There are **four mandatory conditions**, and missing one means the application is not accepted, however high your score. Only time on E-9, E-10 and H-2 counts.",
          "Six industry groups are eligible: manufacturing, root industries (뿌리산업), construction, agriculture and livestock, shipbuilding, and fishing or coastal shipping. Outside those six, four years of work still does not qualify."
        ],
        "table": {
          "head": [
            "Condition",
            "Requirement"
          ],
          "rows": [
            [
              "Time in Korea",
              "Four years or more within the last ten, on E-9, E-10 or H-2"
            ],
            [
              "Employment contract",
              "Two more years with the current employer, annual salary from 26 million won"
            ],
            [
              "Employer recommendation",
              "The company you have worked for at least one year must recommend you"
            ],
            [
              "Points",
              "200 of 300 or more, with at least 50 points each for income and Korean"
            ]
          ]
        }
      },
      {
        "heading": "How are the E-7-4 points calculated? 300 total, 200 to pass",
        "paragraphs": [
          "Points come from basic items (income, Korean, age), bonus items (recommendation, seniority, trade certificates, a Korean degree, a driving licence) and deductions (fines, tax arrears, immigration violations). The total is 300 and the pass mark is 200.",
          "The trap is that income and Korean each need **at least 50 points**. Bonus points cannot cover them: a low earner fails even with a total above 200."
        ],
        "table": {
          "head": [
            "Item",
            "How it is scored",
            "Points"
          ],
          "rows": [
            [
              "Annual income",
              "Average of the last two years, starting at 25 million won",
              "50 - 120"
            ],
            [
              "Korean",
              "TOPIK 2 = 50, TOPIK 3 = 80, TOPIK 4 or above = 120",
              "50 - 120"
            ],
            [
              "Age",
              "27 to 33 scores highest, 34 to 40 scores less",
              "40 - 60"
            ],
            [
              "Employer recommendation",
              "Mandatory, and the largest single bonus",
              "50"
            ],
            [
              "Three years with the current employer",
              "Counted from your current start date",
              "20"
            ],
            [
              "Trade certificate, Korean degree, driving licence",
              "Bonuses stack",
              "10 - 20"
            ],
            [
              "Deductions",
              "Fines, tax arrears, immigration violations",
              "up to -50"
            ]
          ]
        }
      },
      {
        "heading": "When and where do you apply?",
        "paragraphs": [
          "Korea issued **33,000 slots** for E-7-4 in 2026, with applications from 1 March to 31 December through 하이코리아 (hikorea.go.kr), split by the last digit of your birth year: Monday takes 1 and 6, Tuesday 2 and 7, through Friday for 5 and 0. When the quota runs out the window closes mid-year, so apply early.",
          "The file is evidence, not prose: the status change form, passport and residence card, a tax office income certificate for the last two years, a Korean test certificate, a two-year employment contract, the employer's recommendation letter, the business registration and the company's insurance subscriber list."
        ]
      },
      {
        "heading": "Can you go straight from D-2 or D-10 to E-7-4?",
        "paragraphs": [
          "No. **E-7-4 is only for people who have been in Korea on E-9, E-10 or H-2**, so D-2 students and D-10 job seekers are outside it. This is the most common misreading of short summaries about the skilled worker visa.",
          "The student route is D-2, then D-10 to look for work after graduation, then E-7-1 or E-7-2 once you have a contract in your field. D-10-1 is scored out of 190 points, needs at least 60 in total and 20 in the basic items; since October 2025 the maximum stay on D-10 is three years.",
          "Four years on E-9 and then E-7-4 is one road; a Korean degree, D-10 and then E-7-1 is another."
        ]
      }
    ],
    "faq": [
      {
        "q": "Does four years on E-9 guarantee the E-7-4 visa?",
        "a": "No. Four years is only the first condition. You also need a two-year contract paying at least 26 million won a year, a recommendation from your current employer, 200 points in total and no tax arrears or criminal fines. The annual quota is limited, 33,000 for 2026, so applying early still helps."
      },
      {
        "q": "Can you apply without TOPIK?",
        "a": "There is a temporary route until 31 December 2026: with all other items met and 150 points in total, the Korean requirement can be deferred until your first extension. Within those two years you must reach TOPIK 2 or finish level 2 of the social integration programme, otherwise your stay is cut to six months and can be cancelled."
      },
      {
        "q": "Can E-7-4 holders bring family?",
        "a": "Yes. A spouse and children under 18 can come on an F-3 accompanying visa for the same period as yours. The condition is that you have already met the Korean language requirement; if your Korean is deferred, you cannot invite family until you reach TOPIK 2 or equivalent."
      }
    ]
  },
  "viet-cv-tieng-han": {
    "title": "Writing a Korean CV: layout, vocabulary and rejection mistakes",
    "description": "A Korean job application needs two documents: 이력서 and 자기소개서. The layout, the four essay prompts, useful vocabulary and five mistakes that get you cut.",
    "sections": [
      {
        "heading": "How is a Korean CV different from an English one?",
        "paragraphs": [
          "A Korean application is two separate documents: **이력서** is a table of facts with no narrative, and **자기소개서** is an essay answering four fixed prompts. Sending a Western CV, or only one of the two, usually fails the document screening before anyone reads your experience.",
          "Large companies run their own 입사지원서 portal that merges both parts into one form. Smaller firms ask for two files in the 사람인 or 잡코리아 template, so download the company's own form before you start."
        ]
      },
      {
        "heading": "What sections does a Korean CV have?",
        "paragraphs": [
          "이력서 follows the fixed order below, newest first. Its job is to let a recruiter scan for ten seconds and see that you qualify, not to tell a story."
        ],
        "table": {
          "head": [
            "Section",
            "What goes in",
            "Note"
          ],
          "rows": [
            [
              "인적사항",
              "Name, date of birth, nationality, visa type, address, phone",
              "State the visa type and expiry date"
            ],
            [
              "학력사항",
              "School, major, dates, GPA if strong",
              "Highest degree first"
            ],
            [
              "경력사항",
              "Company, title, duties, results",
              "Verb plus number, no storytelling"
            ],
            [
              "자격사항",
              "Trade certificates, driving licence, language tests",
              "Include the issue date"
            ],
            [
              "어학사항",
              "TOPIK, TOEIC, score and test date",
              "Only scores still valid"
            ],
            [
              "기타",
              "The 병역사항 military service row",
              "Foreigners write 해당 없음"
            ]
          ]
        }
      },
      {
        "heading": "자기소개서: the four prompts Korean employers always ask",
        "paragraphs": [
          "This is an essay, not a cover letter, and it must be written in **formal 격식체** (-습니다/합니다). Each prompt has its own character limit, and going under or over is penalised.",
          "Each prompt runs 500 to 1,000 characters; reviewers score the substance and your written business Korean at the same time."
        ],
        "items": [
          "- 성장과정: one value plus one experience that formed it, not a family biography.",
          "- 성격의 장단점: a strength tied to the job description, a real weakness and how you fix it.",
          "- **지원동기**: cite a specific product or news item from the company; generic praise is rejected.",
          "- **입사 후 포부**: what you learn in year one, what you take on in years two and three, tied to the JD."
        ]
      },
      {
        "heading": "Vocabulary and sentence patterns to include",
        "paragraphs": [
          "Using the right recruiting terms matters more than elegant sentences. The person reading your file works in HR, not as a Korean teacher."
        ],
        "items": [
          "- 이력서 / 자기소개서 / 입사지원서: resume / self-introduction essay / application form.",
          "- 경력 (experience), 신입 (new graduate), 경력직 (experienced hire), 담당 업무 (duties).",
          "- 성과 (results), 협업 (collaboration), 개선 (improvement), 자동화 (automation).",
          "- Opening for 지원동기: \"귀사의 ○○ 사업을 보고 지원했습니다\" (I applied after seeing your ○○ business).",
          "- Opening for 입사 후 포부: \"입사 후 1년은 ○○를 익히고, 2년차에는 ○○를 맡겠습니다\"."
        ]
      },
      {
        "heading": "Mistakes that get your file skipped",
        "paragraphs": [
          "Most rejections come from format errors below, not from missing experience."
        ],
        "items": [
          "- Machine-translating an English CV: grammatically fine, wrong recruiting register.",
          "- Leaving out visa type and expiry: the recruiter cannot tell whether you may work at all.",
          "- Praising the company with a line anyone could write, with no sign you researched it.",
          "- Stuffing achievements into 이력서: that section is a ten-second filter, not a story.",
          "- Naming the file carelessly; follow the company template, for example 홍길동_이력서.pdf."
        ]
      }
    ],
    "faq": [
      {
        "q": "Do foreigners need a photo on a Korean CV?",
        "a": "Most private firms still expect a 3x4 photo and a date of birth field, even though the law bars companies with 30 or more staff from asking for job-irrelevant personal data. Public institutions use the blind template with no photo and no school name. If the form has a photo box, fill it; if it is optional, leaving it empty is fine."
      },
      {
        "q": "What TOPIK level do you need for 자기소개서?",
        "a": "You can write at TOPIK 3, but at that level sentence endings and the mix of spoken and written style are the first things penalised. TOPIK 4 is the safe level. Whatever your score, have a Korean speaker proofread it; grammar errors in an essay read as a competence problem, not a typo."
      },
      {
        "q": "Should you state a desired salary in the CV?",
        "a": "Keep it out of 이력서 and 자기소개서 and save it for the interview or the offer stage. If the form forces a number, give a range based on the industry average and say it is negotiable. A figure far above the role's band gets you filtered out before the interview."
      }
    ]
  },
  "phong-van-xin-viec-han-quoc": {
    "title": "Job interviews in Korea: common questions and how to answer",
    "description": "How many rounds Korean interviews take, six questions that come up most, how to answer the visa question, and the mistakes that sink foreign candidates.",
    "sections": [
      {
        "heading": "How does a Korean job interview run?",
        "paragraphs": [
          "Korean companies usually hire through **two interview rounds**: the first with the direct manager, testing skills and experience; the second with senior management or HR, judging attitude and cultural fit. Both are usually conducted in **Korean**, even when the job itself runs in English.",
          "Every interview opens with **1분 자기소개**, a one-minute self-introduction. It is the only question you know for certain, so practise it aloud with a timer instead of reciting it like a script."
        ]
      },
      {
        "heading": "Common questions and what the interviewer wants",
        "paragraphs": [
          "Most second-round questions come from the 자기소개서 you submitted, so reread your own essay before entering the room. The table lists the six questions foreign candidates hear most."
        ],
        "table": {
          "head": [
            "Question",
            "What they want",
            "How to answer"
          ],
          "rows": [
            [
              "1분 자기소개를 해 주세요",
              "Whether you can be brief and clear",
              "Name, background, reason for applying, inside 60 seconds"
            ],
            [
              "지원동기를 말씀해 주세요",
              "Whether you researched the company",
              "One specific product or news item, tied to what you will do"
            ],
            [
              "본인의 장단점은 무엇인가요?",
              "Whether you judge yourself honestly",
              "One strength tied to the JD, one real weakness and your fix"
            ],
            [
              "한국에서 얼마나 살았나요?",
              "How well you have settled in",
              "Concrete dates, how you studied, no apology for your Korean"
            ],
            [
              "비자는 어떻게 되나요?",
              "Whether the company must sponsor you",
              "Visa type, expiry, who files the papers, what you prepared"
            ],
            [
              "갈등을 어떻게 해결하셨나요?",
              "How you work in a team",
              "One real case as situation, action, result"
            ]
          ]
        }
      },
      {
        "heading": "How should you answer the visa question?",
        "paragraphs": [
          "This question decides outcomes for foreign candidates, and it is where people lose points by talking around it. If you hold **F-2, F-4 or F-5**, say so at once: no sponsorship needed, you can start immediately. That is an advantage, so do not make the interviewer ask twice.",
          "If you are on **D-10 and need to move to E-7**, state plainly what the company must do, what the file contains, and that you already have the degree, TOPIK score and contract. Hiding your status only wastes both sides' time, because the document stage will reveal it."
        ]
      },
      {
        "heading": "Mistakes that cost you points in the first minute",
        "paragraphs": [
          "Korean interviewers score both content and delivery. The four habits below come up most in company surveys about rejected candidates."
        ],
        "items": [
          "- Rambling: keep each answer to 40 or 60 seconds and stop when the point is made.",
          "- Looking at the table, speaking too quietly, mumbling while you think.",
          "- Criticising a former employer or colleague, even with good reason.",
          "- Asking about salary and leave in your very first question.",
          "- Praising the company with a line anyone could have written."
        ]
      },
      {
        "heading": "What should you prepare before the interview?",
        "paragraphs": [
          "Preparing in the right order beats memorising more answers. The list below is enough for a small or mid-sized firm; large companies add aptitude tests and group tasks."
        ],
        "items": [
          "- Reread the 이력서 and 자기소개서 you submitted and mark three spots likely to be probed.",
          "- Prepare two or three numbers about past results: sales, turnaround time, error rate.",
          "- Rehearse 1분 자기소개 aloud five times, timed and recorded, to hear your pace.",
          "- Bring your 외국인등록증, printed copies of the file and a pen; arrive 10 to 15 minutes early."
        ]
      }
    ],
    "faq": [
      {
        "q": "Can you interview with weak Korean?",
        "a": "Yes, if the role runs in English or Vietnamese and the company already knows your level from the application. Make your self-introduction and experience description in Korean solid, and offer to slow down or switch to English for the rest. Do not claim strong Korean and then go silent when the follow-up question comes."
      },
      {
        "q": "Should you bring an interpreter?",
        "a": "Only with the company's agreement beforehand. Turning up with an unannounced interpreter reads as poor preparation. For a role that requires Korean, an interpreter also lowers their estimate of your language ability. If you need one, ask the company to arrange it, or request an English interview in the scheduling email."
      },
      {
        "q": "How long until you hear the result?",
        "a": "The fair hiring law requires companies to inform candidates without delay but sets no fixed deadline. In practice small firms reply within one to two weeks and large ones take longer. After two weeks, send one short thank-you email asking about the timeline, politely and once."
      }
    ]
  },
  "hoan-thue-cuoi-nam-han-quoc": {
    "title": "Tax refunds and pension when you leave Korea: steps and deadlines",
    "description": "Three payments you can claim when leaving Korea: income tax, national pension and departure guarantee insurance. The paperwork and the five-year deadline.",
    "sections": [
      {
        "heading": "What can you claim back when you leave Korea?",
        "paragraphs": [
          "A foreign worker leaving Korea can recover **three separate payments**: income tax overpaid, **national pension** (국민연금) withheld from monthly wages, and departure guarantee insurance (출국만기보험) that the employer pays in place of severance. Three different bodies pay them, and they are never merged into one.",
          "Many people know only the third because it is paid close to the flight date; the other two are larger and the easiest to lose."
        ]
      },
      {
        "heading": "Income tax: where to file and how long you have",
        "paragraphs": [
          "If your employer ran **연말정산**, the year-end settlement, in February, most of the tax has already been settled. If you quit mid-year, worked two jobs in one year, or lacked deduction documents, you file yourself; the 종합소득세 window is May of the following year, and an amended claim (경정청구) is possible for five years.",
          "The 홈택스 portal is Korean-only, so prepare in advance: the 원천징수영수증 from your employer, your 외국인등록증, and a Korean bank account because refunds go to a Korean account. If you cannot read Korean, call 1588-0560, the tax service's English line."
        ]
      },
      {
        "heading": "National pension 국민연금: who gets it back?",
        "paragraphs": [
          "Not everyone leaving Korea qualifies. There are three routes, and the easiest one is for people who worked on E-9 or H-2.",
          "The refund is your own contributions plus interest, not the full 9% paid jointly by you and the employer. To find your exact amount, call **1355** or visit a branch with your residence card number."
        ],
        "table": {
          "head": [
            "Case",
            "Condition",
            "Note"
          ],
          "rows": [
            [
              "Worked on E-9 or H-2",
              "Nationality not considered",
              "Refunded on departure"
            ],
            [
              "Country with a social security agreement",
              "Per the agreement text",
              "Ask 1355 with your nationality"
            ],
            [
              "Country applying reciprocity",
              "That country refunds Koreans too",
              "Minimum periods differ"
            ],
            [
              "Other cases",
              "Usually no refund",
              "Periods may be combined with your home pension"
            ]
          ]
        }
      },
      {
        "heading": "Deadlines and steps before your flight",
        "paragraphs": [
          "You can apply from one month before departure, and you need a ticket showing the date. Your employer must also report your loss of insured status (자격상실) before the file moves; do not take the company's word for it, call 1355 to check.",
          "There are three ways to be paid: into a Korean account, to a Vietnamese account, or in foreign cash at Incheon airport on the day of the flight; from any other airport you must take a transfer."
        ],
        "items": [
          "- Basic documents: the claim form, passport or residence card, flight ticket, receiving account number.",
          "- Any 국민연금 branch accepts the file.",
          "- If you choose airport payment, keep the receipt to exchange for the payment order.",
          "- **Do not close your Korean account** before the money arrives; payment is released only after departure is confirmed."
        ]
      },
      {
        "heading": "Can you do this after returning home?",
        "paragraphs": [
          "Yes, but slowly and with more paperwork. Pension: post the file to 국민연금. Tax: file an amendment on 홈택스 if your certificate still works, or send paper forms.",
          "The deadline to remember is **five years** from the date the right arose, counted from your departure. After five years the right expires and cannot be extended, so handle it within a few months of leaving rather than when you suddenly need the money."
        ]
      }
    ],
    "faq": [
      {
        "q": "How long does the pension refund take?",
        "a": "Money is released only after the pension service confirms your departure, so it usually arrives days to weeks after the flight, depending on the method. Airport payment is same-day. A transfer to a Vietnamese account takes longest because it passes through intermediary banks and may lose fees along the way."
      },
      {
        "q": "How do you check how much pension you paid?",
        "a": "Look for a 국민연금 line on your monthly pay slip, then call 1355 or visit a branch with your name, date of birth and residence card number to print your contribution history. If the months recorded are fewer than the months you worked, the employer may have under-reported; asking while you are still in Korea is far easier to fix."
      },
      {
        "q": "Do you lose anything by quitting and flying home immediately?",
        "a": "Nothing is lost if you complete the steps, but delays are likely. Without a departure confirmation the pension file stalls; without a 원천징수영수증 you cannot file the tax claim. Ask your employer for the documents before the flight and keep one Korean bank account active."
      }
    ]
  },
  "cuoc-song-o-han-quoc-chi-phi": {
    "title": "Cost of living in Korea 2026: rent, food, transport, phone",
    "description": "2026 figures for living costs in Korea: Seoul one-room rent, average spending for a single household, the minimum wage, and how to split a monthly budget.",
    "sections": [
      {
        "heading": "How much does a month in Korea cost?",
        "paragraphs": [
          "Household survey data puts **a single-person household in Korea at about 1.69 million won a month** (20.26 million a year), against 3.1 million for the average household. In Seoul rent alone runs about **710,000 won**, so students usually need 1.2 to 2 million won a month.",
          "These are reference levels: in the same city, a dorm resident and someone renting a flat differ by a million won or more. Read the table below as a frame to calculate from, then replace it with real prices in your district."
        ]
      },
      {
        "heading": "Housing: the largest line item",
        "paragraphs": [
          "A March 2026 survey by 다방, built on Ministry of Land real transaction prices, found that **a Seoul one-room (원룸) averages 710,000 won a month with a 10 million won deposit**, up 40,000 won on the previous month. Gangnam district is highest, about 1.4 times the average.",
          "The deposit is the part people forget when budgeting. **전세**, a large deposit with no monthly rent, averages 213.86 million won for the same unit and is out of reach for most newcomers without a loan. On top of rent there is 관리비, the building management fee, usually billed separately by consumption."
        ]
      },
      {
        "heading": "Food, transport and phone: the easiest lines to cut",
        "paragraphs": [
          "These three are not the biggest but they decide whether you save anything. Eating out in Korea costs several times a home-cooked meal, so students in dorms or rooms with a kitchen spend noticeably less than those buying every meal.",
          "Subway and bus with a T-money card cost far less than taxis, and many campuses run shuttle routes. On phones, the three major carriers are expensive while **알뜰폰 (MVNO)** plans cost roughly half; switch once you have a residence card and a bank account."
        ]
      },
      {
        "heading": "Reference cost table for 2026",
        "paragraphs": [
          "Every figure below comes from a source published in 2026, rounded. They are national or Seoul-wide averages, not the price you will meet in a specific neighbourhood."
        ],
        "table": {
          "head": [
            "Item",
            "Reference level",
            "Source"
          ],
          "rows": [
            [
              "Minimum wage",
              "10,320 won an hour, 2,156,880 won a month",
              "Ministry of Employment"
            ],
            [
              "Seoul 원룸 rent",
              "710,000 won a month, 10 million deposit",
              "다방, March 2026"
            ],
            [
              "Seoul 원룸 전세",
              "213.86 million won on average",
              "다방, March 2026"
            ],
            [
              "Single household spending",
              "About 1.69 million won a month",
              "Household survey"
            ],
            [
              "Average household spending",
              "3.1 million won a month",
              "Q1 2026"
            ],
            [
              "Four social insurances",
              "About 9% of wages, split with the employer",
              "National Pension Service"
            ]
          ]
        }
      },
      {
        "heading": "How do students and workers differ?",
        "paragraphs": [
          "Students usually live in dorms or small rooms, eat in the campus cafeteria and walk or take the bus, so their total sits below the average above. Workers add **four social insurances** (about 9% of wages, split with the employer), a larger deposit and daily commuting.",
          "A practical budget: take the monthly minimum wage of 2,156,880 won as the floor, subtract rent and 관리비 first, then split the rest between food, transport and phone. If you take part-time work on D-2 or D-10, remember the hour limits attached to your status and do not budget income beyond them."
        ]
      }
    ],
    "faq": [
      {
        "q": "Is 1.5 million won a month enough in Seoul?",
        "a": "Enough if you live in a dorm or a cheap room and cook for yourself. Not enough if you rent a 원룸 at the 710,000 won average, because housing and 관리비 alone take nearly half the budget. The 1.5 million figure only works when rent sits outside it, for example in a university dorm."
      },
      {
        "q": "Should you rent a place before arriving?",
        "a": "Not for a first arrival. You cannot view the room, you do not know the bus routes, and wiring a deposit in advance invites scams. Stay in a dorm or a weekly room for the first month, then look for housing once you have arrived with a residence card and a bank account."
      },
      {
        "q": "Do you get the deposit back?",
        "a": "Yes, if the contract is still valid and the room is not damaged beyond normal wear. Keep the contract, photos of the room on move-in day and the transfer receipt. Landlords usually return it within a few weeks of your moving out, so never deposit more than you can afford to wait for."
      }
    ]
  },
  "gks-dai-hoc-han-quoc": {
    "title": "GKS Undergraduate Scholarship 2027: eligibility, documents, deadline and benefits",
    "description": "The 2027 GKS undergraduate program offers 286 places, with online applications closing at 18:00 on 30 September 2026 and final results expected on 7 January 2027.",
    "sections": [
      {
        "heading": "How many places does GKS Undergraduate 2027 offer, and when do you apply?",
        "paragraphs": [
          "The 2027 round offers **286 places**: 156 through the embassy track, 100 in the UIC program and 30 associate-degree places through the university track. The online portal is open from **15 September until 18:00 on 30 September 2026** Korea time, with final results expected on **7 January 2027**. This is a full scholarship from the Korean government, not a partial award from a single university."
        ]
      },
      {
        "heading": "What are the eligibility requirements?",
        "paragraphs": [
          "You must be **under 25**, meaning born after 1 March 2002, hold a non-Korean citizenship and have never graduated from a Korean high school or associate degree program. Dual citizens who hold Korean nationality, and applicants whose parents have not renounced Korean citizenship, are not eligible.",
          "Academics must meet one of three thresholds: an average of **80/100**, a class rank in the **top 20%**, or a CGPA of at least **2.64/4.0** (equivalent to 2.80/4.3 or 2.91/4.5). If your transcript has no CGPA, you must submit a conversion certified by your school rather than calculating it yourself.",
          "Applicants who already hold a bachelor's degree cannot apply. You also cannot have received another Korean government degree scholarship, and you are excluded if you were previously selected for GKS and withdrew before enrolling within the last **3 years**."
        ]
      },
      {
        "heading": "Which documents do you need?",
        "paragraphs": [
          "The file contains seven forms (Forms 1–7), a recommendation letter, your high school diploma and transcript with **apostille or consular confirmation**, a passport, proof of family relationship and a TOPIK or IELTS score report.",
          "The essays are a personal statement and a study plan written directly in the system, limited to **3,000 Korean characters or 5,000 English characters**. The awards section accepts at most **5 documents**, so pick the ones closest to your intended major.",
          "A missing apostille or an uncertified translation is the most common reason files fail the first screening. Originals must be delivered after you pass round one, not scans."
        ]
      },
      {
        "heading": "What does the 2027 GKS-U scholarship cover?",
        "paragraphs": [
          "NIIED pays tuition of **up to KRW 5 million per year**; the university covers anything above that plus the admission fee. The Korean language year is funded at **KRW 5.2 million**, with a one-way economy class flight to Korea.",
          "The monthly allowance is a lump sum: **KRW 13.56 million per year** during the language year and **KRW 14.4 million per year** once you start your degree. It already includes housing, health insurance, the TOPIK fee, Korean proficiency grants and a completion grant, so rent comes out of your own pocket.",
          "The award runs **5–7 years**, one language year plus 4–6 degree years. Applicants with TOPIK level 5 or 6 skip the language year entirely and receive the proficiency grant from the start."
        ]
      },
      {
        "heading": "How do the two application tracks differ?",
        "paragraphs": [
          "The embassy track is applied for online with up to **3 universities**, at least one of which must be a Type B (regional) university. The university track is run by each school, you choose **one university and one department**, and you may reapply there if you fail the embassy first round.",
          "The university track includes 100 UIC places in industry-linked science and engineering programs plus 30 associate-degree places. The embassy track is allocated by country: Vietnam has **one general and one R-GKS place** in the 2027 round.",
          "Listing three top-ranked universities is a way of eliminating yourself, because round three is decided by those universities and failing all three ends your round."
        ]
      },
      {
        "heading": "Mistakes that get a GKS application rejected",
        "paragraphs": [
          "Most rejected files fail on procedure, not grades. Check this list before you submit."
        ],
        "items": [
          "Submitting after 18:00 on 30 September 2026 Korea time: the system closes and does not reopen.",
          "Choosing a university or department that is not in the 2027 University Information file.",
          "Not delivering originals to the embassy after passing round one.",
          "Withdrawing within the first three months of enrolment: you must return everything received, including airfare and allowances.",
          "Asking to change majors after selection: the guidelines do not allow it."
        ]
      }
    ],
    "faq": [
      {
        "q": "Can you apply for GKS-U without TOPIK or IELTS?",
        "a": "Yes, neither certificate is mandatory. Language scores do count in the competency review: TOPIK level 5 or above earns 100% of the language points, TOPIK 3 about 80%, and IELTS 6.0 about 70%. With no score at all you lose most of that category."
      },
      {
        "q": "Is there still a chance after failing the embassy first round?",
        "a": "Yes. The university track accepts applications into November 2026 on each school's own schedule, and the guidelines allow embassy first-round failures to apply. Check the university deadline before the first-round results are published."
      },
      {
        "q": "Is one year of Korean language study compulsory?",
        "a": "No, if you already hold TOPIK level 5 or 6 when applying. If you reach level 5–6 within the first six months of the language year, the remaining six months are waived and you start your degree in September 2027."
      }
    ]
  },
  "gks-thac-si-tien-si-han-quoc": {
    "title": "GKS Master's and PhD Scholarship: eligibility, three-round process and benefits",
    "description": "GKS-G 2026 offers 2,000 places, a three-year master's, a four-year PhD and KRW 16.56 million a year during the degree. See age, GPA and deadline rules.",
    "sections": [
      {
        "heading": "What is the GKS graduate scholarship and how many places does it offer?",
        "paragraphs": [
          "GKS-G is the Korean government's full scholarship for master's and doctoral study. The 2026 round offers **2,000 places**, 800 through embassies and 1,200 through universities. A master's takes **3 years** (one language year plus two) and a PhD **4 years** (one plus three). The 2027 guidelines had not been published as of December 2026."
        ]
      },
      {
        "heading": "Age, degree and academic requirements",
        "paragraphs": [
          "You must be **under 40**, meaning born after 1 September 1986. Serving academics in ODA recipient countries get an extension to **under 45**, born after 1 September 1981.",
          "A master's applicant needs a bachelor's degree; a doctoral applicant needs a master's. Grades must reach **80/100**, the top 20% of the class, or a CGPA of at least 2.64/4.0, 2.80/4.3, 2.91/4.5 or 3.23/5.0.",
          "You are not eligible if you graduated from a Korean university, including online programs, or previously received a degree scholarship from another Korean government body outside NIIED."
        ]
      },
      {
        "heading": "The three rounds and the 2026 timeline",
        "paragraphs": [
          "The embassy track runs three rounds: the embassy screens, NIIED reviews the file, then the three chosen universities decide. The university track has two rounds because the university screens before forwarding to NIIED.",
          "In 2026 the portal ran from 11:00 on **12 February** to 18:00 on **25 February** Korea time. First-round results came on 17 March, files reached NIIED by 1 April, second-round results in early May and third-round results by 6 June."
        ],
        "table": {
          "head": [
            "Stage",
            "Date (2026)"
          ],
          "rows": [
            [
              "Application",
              "12–25 February"
            ],
            [
              "First-round result",
              "17 March"
            ],
            [
              "Files reach NIIED",
              "1 April"
            ],
            [
              "Second-round result",
              "early May"
            ],
            [
              "Third-round result",
              "6 June"
            ],
            [
              "Final university choice",
              "12 June"
            ],
            [
              "Final results",
              "late June"
            ]
          ]
        }
      },
      {
        "heading": "What the 2026 GKS-G award covers",
        "paragraphs": [
          "Tuition is covered **up to KRW 5 million per year**, with the university paying the excess and the admission fee. The Korean language year is funded at **KRW 5.2 million**, paid in four quarters.",
          "The allowance depends on stage: **KRW 14.4 million per year** during the language year, **KRW 16.56 million per year** during the degree, and **KRW 20.88 million per year** for the research program. It is a lump sum covering housing, insurance, the TOPIK fee and Korean proficiency grants."
        ],
        "table": {
          "head": [
            "Item",
            "2026 amount"
          ],
          "rows": [
            [
              "Tuition",
              "up to KRW 5 million per year"
            ],
            [
              "Korean language course",
              "KRW 5.2 million per year (4 quarters)"
            ],
            [
              "Airfare",
              "economy class, actual cost"
            ],
            [
              "Allowance, language year",
              "KRW 14.4 million per year"
            ],
            [
              "Allowance, degree program",
              "KRW 16.56 million per year"
            ],
            [
              "Allowance, research program",
              "KRW 20.88 million per year"
            ]
          ]
        }
      },
      {
        "heading": "Embassy track or university track?",
        "paragraphs": [
          "The embassy track has 800 places but allocates them by nationality, so you compete with applicants from your own country. The university track has 1,200 places, including 480 R-GKS, 403 R&D and 80 Global Network places.",
          "The university track lets you contact a professor and the graduate office before applying; R&D and Global Network places are selected by each university on its own criteria rather than a common GPA cut-off.",
          "You may apply through one track only. Applying twice, or naming two departments in one file, leads to disqualification."
        ]
      },
      {
        "heading": "Details applicants tend to miss",
        "paragraphs": [
          "The 2027 GKS-G guidelines had not been released, and usually appear in February. The dates above are from the 2026 round so you can plan ahead."
        ],
        "items": [
          "TOPIK 5–6 exempts you from the language year; students in 100% English-taught programs and ODA academics can also request an exemption.",
          "Applicants from China and the Czech Republic do not receive round-trip airfare under bilateral agreements.",
          "Withdrawing within the first three months of enrolment requires repaying everything received.",
          "The research program covers no tuition and no language course, only the allowance.",
          "Transferring to another university after selection is almost never approved."
        ]
      }
    ],
    "faq": [
      {
        "q": "Can you apply for GKS-G without TOPIK?",
        "a": "Yes. The guidelines allow applications without a valid TOPIK certificate, but language scores still count in the review and you must meet the Korean requirement to enter the language year. TOPIK level 3 or above is a clear advantage."
      },
      {
        "q": "Can you apply for GKS-G after studying in Korea?",
        "a": "No. Anyone who graduated, or expects to graduate, from a Korean university, including online programs, is ineligible. The rule applies to both master's and doctoral applicants."
      },
      {
        "q": "Can you apply through both the embassy and university tracks?",
        "a": "No. Each applicant may use one track and name one department at one university. Duplicate applications are removed during document screening."
      }
    ]
  },
  "hoc-bong-cua-truong-han-quoc": {
    "title": "University scholarships in Korea: how much KAIST, POSTECH, Yonsei and Korea University waive",
    "description": "KAIST and POSTECH waive 100% of tuition for international students, Yonsei UIC 100% for up to four years, and Korea University 30% to 100%. Compare the terms.",
    "sections": [
      {
        "heading": "How much do Korean university scholarships actually cover?",
        "paragraphs": [
          "Most awards cover **30–100% of tuition**, and top universities assess you automatically when you apply. KAIST and POSTECH waive **100% of tuition** for admitted international students; Yonsei UIC waives 100% for up to four years; Korea University offers tiers from 30% to 100%. Average annual tuition at four-year universities in 2026 was **KRW 7.27 million**."
        ]
      },
      {
        "heading": "KAIST and POSTECH: effectively free if you get in",
        "paragraphs": [
          "The KAIST Scholarship covers **full tuition for eight semesters** plus **KRW 350,000 per month** and health insurance. There is no separate application: you tick the KAIST Scholarship box in the financial resources section of your admission file.",
          "To keep it you must hold a GPA **above 2.7/4.3** after your freshman year. That is a forgiving threshold for a science and engineering school, but falling below it costs you that semester's support.",
          "POSTECH waives 100% of tuition for up to eight semesters for **every** admitted international student, adds **KRW 500,000 per month** with no GPA requirement. Students with TOPIK level 4 or above receive a one-off KRW 300,000, and arrival support of up to KRW 2.5 million."
        ]
      },
      {
        "heading": "Yonsei and Korea University: admission rank plus semester GPA",
        "paragraphs": [
          "Yonsei UIC students are automatically considered for an admissions scholarship that can cover **100% of tuition for up to four years**, provided they maintain a GPA of **3.0/4.3**. UIC also offers merit awards of 100%, 50% and one-third of tuition based on the previous semester's GPA.",
          "Korea University's Anam Global Scholarship covers 100% for eight semesters for the top admitted student in each track. Semester awards include Excellence A at 100%, Excellence B at 65% and High Achievers at 50%.",
          "The remaining tiers are Challenge A at 30% for students who improved their grades and Bright Futures at 50% for students in financial need; both require a separate application. Every KU award requires at least **12 credits** in the semester being assessed."
        ],
        "table": {
          "head": [
            "University",
            "Scholarship",
            "Coverage",
            "Renewal condition"
          ],
          "rows": [
            [
              "KAIST",
              "KAIST Scholarship",
              "100% tuition + KRW 350,000/month",
              "GPA above 2.7/4.3 after freshman year"
            ],
            [
              "POSTECH",
              "Basic / Jigok",
              "100% tuition + KRW 500,000/month",
              "University's continued-support criteria"
            ],
            [
              "Yonsei UIC",
              "Admissions Scholarship",
              "100% for up to 4 years",
              "GPA 3.0/4.3"
            ],
            [
              "Korea University",
              "Excellence A / B",
              "100% / 65%",
              "12 credits, GPA ranking"
            ],
            [
              "Korea University",
              "High Achievers",
              "50%",
              "12 credits in each of two semesters"
            ]
          ]
        }
      },
      {
        "heading": "What do other universities offer?",
        "paragraphs": [
          "UNIST gives **every** international student 100% tuition in the first semester. From the second semester the award becomes 100% or 50% depending on academic performance, with a minimum of 12 credits.",
          "Ewha Womans University runs the EGPP program: 100% of tuition including the admission fee, dormitory and a stipend, for up to eight semesters. It is judged on leadership potential through the application file, with no published score cut-off.",
          "Other universities typically waive 20–50% based on TOPIK or GPA, but many disclose the figure only after admission. Ask the international admissions office before you apply to get the real number."
        ]
      },
      {
        "heading": "How to compare university scholarships properly",
        "paragraphs": [
          "Compare **what you still pay**, not the percentage. Yonsei's annual tuition in 2026 was **KRW 9.95 million**, against KRW 4.25 million at a national university, so a 50% waiver at Yonsei can cost more than a 30% waiver at a public school.",
          "Ask three questions before choosing: whether the award renews automatically, whether it stacks with other scholarships, and whether a minimum credit load applies.",
          "Admissions scholarships are usually guaranteed only for the first semester. From then on you move to GPA-based awards, so read the renewal terms instead of looking at the 100% headline."
        ]
      }
    ],
    "faq": [
      {
        "q": "Do you need a separate scholarship application?",
        "a": "Mostly no. KAIST, POSTECH and the Yonsei UIC admissions scholarship are assessed together with your admission file. Korea University's Challenge A and Bright Futures are the exception and require an application through KUPID within the published window."
      },
      {
        "q": "Is a 100% tuition waiver enough to live on?",
        "a": "Not quite. KAIST pays KRW 350,000 per month and POSTECH KRW 500,000, while housing and food in Daejeon or Pohang usually exceed that. You still need a few hundred thousand won a month from another source."
      },
      {
        "q": "Do universities require TOPIK for a scholarship?",
        "a": "Not at KAIST or POSTECH. POSTECH only adds a one-off KRW 300,000 for TOPIK level 4 or above. Many other universities use TOPIK to set tuition discounts, so a certificate still helps."
      }
    ]
  },
  "hoc-bong-quy-doanh-nghiep-han-quoc": {
    "title": "Foundation and corporate scholarships in Korea: POSCO, Samsung and Hyundai",
    "description": "POSCO Global Scholarship funds full master's and PhD study, Samsung Global Hope covers 100% of tuition plus KRW 800,000 a month, Hyundai CMK targets eight ASEAN countries.",
    "sections": [
      {
        "heading": "Which foundation and corporate scholarships exist in Korea?",
        "paragraphs": [
          "The three worth tracking are **POSCO Global Scholarship** (full master's and PhD funding, 19 recipients in 2026), **Samsung Global Hope** (100% tuition plus KRW 800,000 a month for undergraduates) and **Hyundai Motor Chung Mong-Koo** (eight ASEAN countries, Vietnam included). Places are scarce: for one program a university may nominate at most 4 candidates."
        ]
      },
      {
        "heading": "POSCO Global Scholarship: full funding for graduate study",
        "paragraphs": [
          "The POSCO TJ Park Foundation covers **full tuition and a monthly living allowance** for international master's and doctoral students in Korea. In 2026 it selected **19 scholars** after a three-month process and expanded from Asia to **27 countries**.",
          "The program has run since 2005 and has supported **532 scholars** with roughly **KRW 22.8 billion** in cumulative funding. It is not an open year-round portal: notices usually appear on the foundation's site and on individual university boards.",
          "Current GKS recipients cannot apply alongside it. If you already hold GKS, look for smaller top-up awards instead of forcing a POSCO application."
        ]
      },
      {
        "heading": "Samsung Global Hope: full tuition plus a stipend",
        "paragraphs": [
          "The Samsung Dream Scholarship Foundation gives undergraduates **100% tuition and KRW 800,000 per month**; graduate students receive **up to KRW 4.8 million per semester**, adjusted for other scholarships they hold.",
          "Eligibility is narrow: citizenship in an OECD DAC list country, **TOPIK level 2** or above, no prior schooling in Korea, no Korean ethnicity and no GKS award.",
          "Each university may nominate at most **4 candidates** for about two places, which makes it an internal competition. At Seoul National University the Fall 2026 deadline was **8 July 2026**."
        ]
      },
      {
        "heading": "Hyundai Motor Chung Mong-Koo: a narrow door for Southeast Asia",
        "paragraphs": [
          "The Chung Mong-Koo Foundation funds master's and doctoral study for **eight ASEAN countries**: Vietnam, Indonesia, Malaysia, the Philippines, Thailand, Laos, Myanmar and Cambodia.",
          "Priority fields are business and economics, future-industry technology, Korean language and studies, and public policy. It is one of the few awards where Vietnamese students have an edge because their nationality is on the list."
        ]
      },
      {
        "heading": "Why corporate scholarships are hard, and how to improve your odds",
        "paragraphs": [
          "Corporate foundations do not hand out awards to whoever clears a score. They select by nationality, field and fit with the foundation's network, so a file that tells the right story matters more than a high GPA."
        ],
        "items": [
          "Watch the international office notice board: announcements often appear only there, not on the foundation's homepage.",
          "Reach TOPIK level 2 or above before applying; without it you are not eligible for Samsung Global Hope at all.",
          "Ask your supervisor or department head for a reference that states your research plan and what you will contribute after graduating.",
          "Choose a field that matches the foundation's criteria: STEM, public policy or Korean studies.",
          "Do not double-apply with GKS: both POSCO and Samsung exclude current GKS recipients."
        ]
      }
    ],
    "faq": [
      {
        "q": "Can second-year students apply for Samsung Global Hope?",
        "a": "Yes. The program accepts both new entrants and students already enrolled in bachelor's, master's, doctoral or combined programs. You must not have attended school in Korea and must not fall under the exclusions."
      },
      {
        "q": "Can Vietnamese students apply for the POSCO Global Scholarship?",
        "a": "Yes. In 2026 the foundation expanded to 27 countries and Vietnamese scholars were among those selected. The main conditions are studying, or about to study, a master's or PhD at a Korean university and not holding GKS."
      },
      {
        "q": "Can you hold GKS and a corporate scholarship at the same time?",
        "a": "Not with these two. Both POSCO Global Scholarship and Samsung Global Hope state that current GKS recipients are ineligible. If you already hold GKS, look at smaller university support such as research grants or merit awards."
      }
    ]
  },
  "giu-hoc-bong-gpa-han-quoc": {
    "title": "Keeping your scholarship in Korea: the GPA you need and how Korean GPAs work",
    "description": "Korean scholarship renewal usually requires a 2.7 to 3.0 GPA on the 4.3 scale plus 12 credits. See how GPA is calculated, converted and why awards get cancelled.",
    "sections": [
      {
        "heading": "What GPA do you need to keep a scholarship in Korea?",
        "paragraphs": [
          "Korea has no single GPA scale: GKS accepts 4.0, 4.3, 4.5, 5.0 and the 100-point scale. Renewal thresholds typically sit at **2.7–3.0** on the 4.3 scale, plus at least **12 credits** per semester. Falling below your university's threshold costs you the award, even if you are not expelled."
        ]
      },
      {
        "heading": "How a Korean GPA is calculated",
        "paragraphs": [
          "The formula is the sum of grade points multiplied by credits, divided by total credits. On the 4.5 scale, a 3-credit A (4.0) gives 12 and a 2-credit B+ (3.5) gives 7, so 19 divided by 5 credits is **3.8**.",
          "An F stays in the denominator and drags the average down hard, so one failed course can erase a semester's work. A retake replaces the grade only if the university allows overwriting; otherwise both attempts appear on the transcript.",
          "Never average the grade points themselves. A 3-credit course weighs three times a 1-credit course, and this mistake is why many students believe they are still above the threshold."
        ]
      },
      {
        "heading": "Converting between scales",
        "paragraphs": [
          "The GKS conversion table puts **80/100** at 2.64/4.0, 2.80/4.3 or 2.91/4.5. A score of 85/100 corresponds to roughly 3.07/4.0 and 3.27/4.3.",
          "Universities accept a conversion certified by your previous school, not a table you build yourself. If your transcript uses a 10-point or 100-point scale only, request an official grading-system certificate at the start."
        ],
        "table": {
          "head": [
            "100-point",
            "4.0 scale",
            "4.3 scale",
            "4.5 scale",
            "5.0 scale"
          ],
          "rows": [
            [
              "80",
              "2.64–2.71",
              "2.80–2.89",
              "2.91–3.00",
              "3.23–3.33"
            ],
            [
              "85",
              "3.07–3.14",
              "3.27–3.36",
              "3.41–3.50",
              "3.79–3.89"
            ]
          ]
        }
      },
      {
        "heading": "Renewal thresholds at individual universities",
        "paragraphs": [
          "The KAIST Scholarship requires a GPA **above 2.7/4.3** after freshman year. That is far below the admission bar, but still enough to catch students who coast through their first semester.",
          "Yonsei UIC's admissions scholarship requires **3.0/4.3**. Dropping below it costs the admissions award, though you can still apply for the semester-based tiers.",
          "Korea University publishes no single threshold: Excellence A and B are ranked by GPA, but every applicant needs at least **12 credits**. POSTECH requires its continued-support criteria; failing them costs the award and can trigger repayment."
        ]
      },
      {
        "heading": "When a scholarship is cancelled outright",
        "paragraphs": [
          "With GKS, the award is cancelled when a scholar accumulates enough academic warnings or withdraws from the program. The guidelines call this cancellation of scholarship and use it as an exclusion criterion in later rounds.",
          "Withdrawing within the first three months of enrolment means repaying everything received, including airfare, allowances and tuition. After three months, partial repayment is decided case by case.",
          "For university awards the penalty depends on the type: semester-based awards stop for that semester, while multi-year admissions awards are renewed or cut at the university's discretion."
        ]
      },
      {
        "heading": "How to protect your GPA while studying in Korean",
        "paragraphs": [
          "Take **12–15 credits** in your first semester rather than 18 to stay on schedule. A weak first semester drags your cumulative GPA and is hard to repair later."
        ],
        "items": [
          "Prioritise 3-credit courses early, since they move your GPA more than 1-credit courses.",
          "Keep at least 12 credits every semester if your award is assessed per semester; fewer means losing it despite good grades.",
          "Ask each professor how grades are weighted in week one: midterm, final and assignments vary widely between courses.",
          "Calculate your GPA on your university's own scale instead of converting to 4.0 and comparing against a 4.3 threshold.",
          "If you fail a course, ask the academic office whether a retake replaces the grade or simply adds another entry."
        ]
      }
    ],
    "faq": [
      {
        "q": "Does one bad semester cost you the scholarship permanently?",
        "a": "It depends on the award. Semester-based scholarships are reassessed next term, so you can recover if your grades rise. For multi-year admissions awards, the university decides whether to cut the remaining years or issue a warning."
      },
      {
        "q": "Is 12 credits per semester mandatory to keep a scholarship?",
        "a": "Many awards require it, including all Korea University international undergraduate scholarships. KAIST and POSTECH focus on GPA rather than credit count, but you still need enough credits to avoid an academic warning."
      },
      {
        "q": "What is the GKS GPA conversion table for?",
        "a": "It is only for the application, so the committee can compare transcripts from different systems. Once you enrol, your GPA is calculated on your university's scale and renewal follows that university's rules."
      }
    ]
  },
  "du-hoc-han-quoc-va-nhat-ban": {
    "title": "Studying in Korea vs Japan: which should you choose?",
    "description": "Korea vs Japan for international students in 2026: tuition, living costs, language tests, visas and job prospects compared side by side.",
    "sections": [
      {
        "heading": "Korea or Japan: which should you choose?",
        "paragraphs": [
          "There is no single answer, but there is a quick way to decide. If your budget is tight and you want a private university in a big city, Korea is easier. If you are aiming at engineering, want to stay and work long term, and can absorb higher costs, Japan is worth considering."
        ]
      },
      {
        "heading": "Tuition: Korea is clearly cheaper at private universities",
        "paragraphs": [
          "According to Study in Korea, 2026 undergraduate tuition averages **4.27 million won per year** at national universities and **7.63 million won** at private ones. The overall average is 6.82 million won.",
          "In Japan, a national university costs about **820,000 yen for the first year** and a private one about **1.3 million yen**; medical and dental programmes cost far more. Japanese language schools range from 610,000 to 1.9 million yen per year.",
          "Roughly converted, Korean private universities are about a third cheaper than Japanese private ones. National university fees, by contrast, are close, so do not pick a country on this number alone."
        ],
        "table": {
          "head": [
            "Cost item",
            "Korea",
            "Japan"
          ],
          "rows": [
            [
              "National university tuition/year",
              "4.27 million won",
              "~820,000 yen (first year)"
            ],
            [
              "Private university tuition/year",
              "7.63 million won",
              "~1.3 million yen (first year)"
            ],
            [
              "Living costs/month",
              "750,000–1,000,000 won",
              "~105,000 yen"
            ],
            [
              "Max part-time hours/week",
              "30 hours (undergraduate)",
              "28 hours"
            ],
            [
              "Main language test",
              "TOPIK",
              "JLPT, EJU"
            ]
          ]
        }
      },
      {
        "heading": "Living costs: a smaller gap than you think",
        "paragraphs": [
          "Study in Korea estimates **750,000–1,000,000 won per month**, including 500,000–700,000 won for housing and 200,000–300,000 won for food.",
          "Study in Japan gives **105,000 yen per month** based on the 2023 JASSO survey, excluding tuition. Average rent is 41,000 yen nationally and 57,000 yen in Tokyo.",
          "The two figures are broadly comparable, but Tokyo is more expensive than Seoul for housing. Outside the capital regions, both countries get noticeably cheaper."
        ]
      },
      {
        "heading": "Language: TOPIK is gentler at the entry level",
        "paragraphs": [
          "TOPIK has only two papers (TOPIK I and TOPIK II). **A score of 120/300 on TOPIK II is level 3**, and 150 is level 4 — the common threshold for Korean university admission.",
          "Japan uses the JLPT with five levels; N2 is usually the minimum for university admission or employment. Undergraduate applicants also sit the EJU, a separate exam for international students, not just a language test.",
          "In short, Korea needs one language exam and Japan needs two. In return, the JLPT carries wider international recognition than TOPIK."
        ]
      },
      {
        "heading": "Visas: Korea's D-2 and Japan's COE",
        "paragraphs": [
          "Korea: the university issues an admission letter and you apply for a D-2 visa at the embassy or a visa application centre. For undergraduate study in the capital region, the bank balance required is **20 million won, held for at least three months**; elsewhere it is 16 million won.",
          "Japan: the school applies for a **Certificate of Eligibility (COE)** first, and only then do you apply for the visa. From 1 July 2026, the single-entry visa fee is about **15,000 yen**, double the previous rate.",
          "Japan adds the COE as an extra step, while Korea funnels documents through one channel. Both require proof of funds and a clear academic record."
        ]
      },
      {
        "heading": "Part-time work and staying on after graduation",
        "paragraphs": [
          "D-2 students in Korea may work **30 hours per week** at undergraduate level and 35 hours at graduate level, according to Study in Korea. After graduation you can move to D-10 and then E-7 if the job matches your major.",
          "In Japan the cap is **28 hours per week**. About 65% of self-funded international students work part-time, earning an average of 81,000 yen per month — enough to offset costs, not to live on.",
          "Long term, Korea offers the easier bridge to a work visa if you speak Korean, because D-10 lets you stay while job hunting. Japan requires N2 and usually hires through school or company referrals."
        ]
      }
    ],
    "faq": [
      {
        "q": "Which country is cheaper for tuition?",
        "a": "Korean private universities are roughly a third cheaper than Japanese private ones (7.63 million won versus about 1.3 million yen per year). National university fees are similar, so tuition is only part of the equation."
      },
      {
        "q": "Do I need the language before I go?",
        "a": "Yes. Korea requires TOPIK 3 for most Korean-taught undergraduate programmes, and Japan requires N2 plus the EJU. If you are short, study at home first or take a D-4 language course in Korea and then switch to D-2."
      },
      {
        "q": "Where is it easier to stay and work?",
        "a": "Korea has the smoother transition: D-2 to D-10 for job hunting, then E-7 once you have a contract. Japan requires N2 and hires through schools or company referrals, so it depends heavily on your network."
      }
    ]
  },
  "chuan-bi-du-hoc-han-quoc-bao-lau": {
    "title": "How long does it take to prepare for studying in Korea? A 6–12 month plan",
    "description": "Preparing to study in Korea usually takes 6–12 months. A milestone plan: choose schools, take TOPIK, prove funds, get a D-2 visa and arrive.",
    "sections": [
      {
        "heading": "How long does preparation take?",
        "paragraphs": [
          "On average **6–12 months** from starting your school search to your flight. If you already have TOPIK 3 and target a school with an early admission round, six months is enough. If you are starting the language from scratch or waiting for the next intake, plan for 9–12 months."
        ]
      },
      {
        "heading": "Milestone 1: 12–9 months out — choose schools and do the maths",
        "paragraphs": [
          "Start with three to five schools filtered by programme, tuition and language requirements. This is when you need the real numbers: national university tuition averages **4.27 million won per year**, private **7.63 million won**, plus 750,000–1,000,000 won per month in living costs.",
          "Do not pick from a ranking and check the price later. The right order is programme, then language requirement, then affordability, then location."
        ]
      },
      {
        "heading": "Milestone 2: 9–6 months out — language and paperwork",
        "paragraphs": [
          "Register for TOPIK early: there are only a few sittings a year and seats in Vietnam fill quickly. The target is **TOPIK 3 (120/300)**, required by most Korean-taught undergraduate programmes.",
          "In parallel, notarise your diploma, transcripts and birth certificate, and obtain an **apostille** or consular legalisation. Translations must be notarised, and academic documents are usually only accepted with consular confirmation issued within the past year."
        ]
      },
      {
        "heading": "Milestone 3: 6–3 months out — applications and proof of funds",
        "paragraphs": [
          "Apply in the school's admission round; the two main intakes are March and September. The file includes the application form, transcripts, recommendation letters, a study plan and financial documents.",
          "This is where most applications fail: for undergraduate study in the capital region the bank balance must be **20 million won, held for at least three months** (16 million won elsewhere). Open the account late and you lose an entire intake."
        ]
      },
      {
        "heading": "Milestone 4: 3–1 months out — visa, flights, housing",
        "paragraphs": [
          "Once the admission letter arrives, apply for the D-2 visa at the embassy or a visa centre. You need a passport, photo, admission letter, financial documents and a **tuberculosis test result** from a designated hospital.",
          "While the visa is processing, book flights and apply for a dormitory. Dorms often fill months before term starts, and if you miss out you will be renting privately with a much larger deposit."
        ]
      },
      {
        "heading": "Milestone 5: the last month and your first week in Korea",
        "paragraphs": [
          "Pack, change a small amount of won, install map apps and buy travel insurance for the first days. Keep paper copies of your admission letter and financial documents in your carry-on.",
          "After arrival you must register for the **Alien Registration Card (ARC) within 90 days**, open a bank account and sign up for courses. Do not leave this to the deadline — immigration appointments in Seoul are usually fully booked."
        ],
        "table": {
          "head": [
            "Timing",
            "Main task",
            "Checkpoint"
          ],
          "rows": [
            [
              "12–9 months out",
              "Choose schools, budget",
              "Shortlist of 3–5 schools"
            ],
            [
              "9–6 months out",
              "TOPIK, notarisation, apostille",
              "TOPIK 3"
            ],
            [
              "6–3 months out",
              "Apply, open savings account",
              "20 million won / 3 months"
            ],
            [
              "3–1 months out",
              "D-2 visa, flights, housing",
              "Admission letter + visa"
            ],
            [
              "Final month",
              "Fly, register for ARC",
              "ARC within 90 days"
            ]
          ]
        }
      }
    ],
    "faq": [
      {
        "q": "Can I prepare in three months?",
        "a": "Very hard. The savings account alone needs a three-month holding period, before document review and visa processing. Only applicants who already have TOPIK, the full balance and the right intake can make it in 3–4 months."
      },
      {
        "q": "Should I take TOPIK or apply first?",
        "a": "Take TOPIK first. Your score determines which schools and programmes will accept you, and many schools only review applications with a certificate in hand. Choosing an intake after you have the score means less rework."
      },
      {
        "q": "What if I miss the intake?",
        "a": "Move to the next round, usually six months later. Use the gap to raise your TOPIK by one level or add a scholarship, since reapplications are judged more favourably when there is visible progress."
      }
    ]
  },
  "hanh-ly-sang-han-quoc": {
    "title": "Packing for Korea: what to bring and what to leave behind",
    "description": "Packing for Korea as a student: what to bring, what to leave, and Korea's 2026 customs rules — the US$800 allowance, banned goods and declaring.",
    "sections": [
      {
        "heading": "Packing for Korea: what to bring and what to skip?",
        "paragraphs": [
          "The short rule: bring **documents, medication and clothes for your first season**, and buy the rest in Korea. Do not bring fresh food, meat, seeds or dairy — Korean customs stops them at the border, and you can be fined on your first day in the country."
        ]
      },
      {
        "heading": "Bring: documents, medication, hard-to-find items",
        "paragraphs": [
          "Documents cannot be replaced: passport, admission letter, financial papers, notarised diplomas, ID photos and copies. Carry paper copies and scans on your phone, stored in two different bags.",
          "Bring enough medication for the first one to two months, with the prescription or original packaging. Medicines containing controlled substances must be declared; if you are unsure, ask before flying rather than risk it at customs.",
          "Korean sockets take **two round pins (type C/F)** while Vietnam uses flat pins, so a universal adapter is worth packing. Keep clothes to the season you arrive in — winter clothing in Korea is cheap and better suited to the weather."
        ],
        "items": [
          "Passport, admission letter, financial documents (originals + scans)",
          "Notarised diplomas and transcripts with apostille",
          "Personal medication with prescription, 1–2 months' supply",
          "Plug adapter, power bank, charging cables",
          "One traditional outfit for holidays and events",
          "Laptop and external drive — both cost more in Korea"
        ]
      },
      {
        "heading": "Leave behind: fresh food and risky items",
        "paragraphs": [
          "Korea enforces strict quarantine on **meat, animal products, fresh fruit, seeds and dairy**. Instant noodles and factory-sealed snacks usually pass, but dried fish, dried squid and salted eggs do not.",
          "Do not pack large quantities of cosmetics, appliances or clothes to resell. Beyond duty, volume looks commercial and goods can be held.",
          "Unnecessary document copies, heavy books and fragile decorations should stay home. Paying for excess baggage costs more than buying replacements in Korea."
        ],
        "items": [
          "Meat, sausages, dried fish, dried squid, salted eggs",
          "Fresh fruit, vegetables, seeds, plants",
          "Milk, cheese, butter and dairy products",
          "Unlabelled medication or products with unclear ingredients",
          "Large quantities that look commercial",
          "Gas canisters and loose lithium batteries in checked baggage"
        ]
      },
      {
        "heading": "Customs: the US$800 duty-free allowance",
        "paragraphs": [
          "According to the Korea Customs Service, travellers may import goods worth up to **US$800** duty free, including purchases at airport duty-free shops. Alcohol and perfume fall under separate allowances on top of the US$800.",
          "Every traveller must submit a **personal effects declaration form**. If you carry declarable goods and fail to declare them, you face penalties and possible seizure, so use the \"goods to declare\" channel rather than the green channel.",
          "Prohibited imports include publications, images and documents that undermine constitutional order or public security, espionage equipment and counterfeit currency. Agricultural, fishery and livestock products are subject to separate quarantine declaration."
        ]
      },
      {
        "heading": "Packing: carry-on and your first day",
        "paragraphs": [
          "Your carry-on should hold documents, medication, one change of clothes, chargers and power banks. Liquids must be in small bottles inside a clear bag under airport security rules; lithium batteries cannot go in checked baggage.",
          "On your first day in Korea you only need three things: a SIM card, a blanket and a small pot. Daiso and student markets stock everything at prices far below bringing it from Vietnam."
        ]
      }
    ],
    "faq": [
      {
        "q": "How much cash can I bring into Korea?",
        "a": "On the Korean side you must declare foreign currency above the set threshold, so keep cash to one or two months of expenses and transfer the rest. Change a small amount of won before flying to cover the bus and your first meals."
      },
      {
        "q": "Can I bring instant noodles, coffee or fish sauce?",
        "a": "Factory-sealed noodles and coffee are generally accepted. Fish sauce and fermented fish products of animal origin are often stopped under quarantine rules, so do not pack them in large quantities."
      },
      {
        "q": "What if my suitcase is overweight?",
        "a": "Weigh it at home first and drop anything you can buy in Korea: hangers, pots, blankets, shampoo. Excess baggage fees usually exceed the price of buying replacements, and you still have to carry them through the airport."
      }
    ]
  },
  "tu-san-bay-incheon-vao-trung-tam-seoul": {
    "title": "Incheon Airport to central Seoul: AREX, bus or taxi?",
    "description": "Incheon Airport to Seoul in 2026: AREX train at 13,000 won, bus at 17,000 won, taxi, and how long each takes so you pick right on arrival day.",
    "sections": [
      {
        "heading": "How do you get from Incheon Airport to Seoul?",
        "paragraphs": [
          "Three main options: the **AREX train** (13,000 won, 43 minutes to Seoul Station), the **limousine bus** (17,000 won, 60–90 minutes depending on stop) and a **taxi** (most expensive, easiest with luggage). On your first day, AREX is the best balance of price and predictability."
        ]
      },
      {
        "heading": "AREX: fastest if you stay near Seoul Station",
        "paragraphs": [
          "The express runs non-stop for **13,000 won** per adult, about 43 minutes from Terminal 1 and 51 minutes from Terminal 2. The all-stop train serves all 14 stations for roughly **4,750 won from T1 and 5,350 won from T2**, taking 59–66 minutes.",
          "The trade-off is clear: pay over 8,000 won more to save 15–20 minutes and get a reserved seat and luggage space. All-stop trains run every 5–10 minutes; express trains every 30–50 minutes.",
          "If you are staying in Hongdae, Gongdeok or near Gimpo, do not take the express to Seoul Station and backtrack — the all-stop train stops at your station and costs less."
        ],
        "table": {
          "head": [
            "Option",
            "Adult fare",
            "Travel time",
            "Best when"
          ],
          "rows": [
            [
              "AREX Express",
              "13,000 won",
              "43 min (T1), 51 min (T2)",
              "Near Seoul Station, heavy luggage"
            ],
            [
              "AREX All-stop",
              "4,750–5,350 won",
              "59–66 min",
              "Hongdae, Gongdeok, Gimpo"
            ],
            [
              "Limousine bus",
              "17,000 won",
              "60–90 min",
              "Myeongdong, Dongdaemun"
            ],
            [
              "Taxi",
              "Base fare 4,800 won",
              "Traffic dependent",
              "Groups, lots of luggage, late night"
            ]
          ]
        }
      },
      {
        "heading": "Limousine bus: one seat, no transfers",
        "paragraphs": [
          "According to Incheon Airport, bus fares into Seoul are **17,000 won** on direct routes and **16,000 won** via Gimpo; children aged 6–13 pay 12,000 won. That table was updated in August 2024.",
          "The bus wins because you never drag a suitcase through a subway station. Route 6001 serves Myeongdong, Dongdaemun and Yongsan — exactly where many students rent.",
          "The downside is traffic. In the evening peak, 60 minutes can turn into 90."
        ]
      },
      {
        "heading": "Taxi: expensive, but worth it in a group or at night",
        "paragraphs": [
          "The standard taxi base fare at the airport is **4,800 won** (2026). A 20% night surcharge applies from 22:00–23:00 and 02:00–04:00, and 40% from 23:00–02:00 — exactly when many flights land.",
          "Split between two or three people, a taxi can cost about the same as the bus and is far quicker. Alone, it is hard to justify unless you land after midnight with no trains running.",
          "Only use the official taxi rank in the arrivals hall. The airport warns about unlicensed drivers soliciting passengers and overcharging, and once you are in the car the money is hard to recover."
        ]
      },
      {
        "heading": "A few times worth memorising for arrival day",
        "paragraphs": [
          "Express trains leave the airport roughly 05:24–22:48 from T1. Land after 22:00 and you will likely need a night bus or a taxi.",
          "The Seoul Station check-in counter opens 05:20–19:00 and is only for express ticket holders — useful for your trip home, not your arrival.",
          "Buy a T-money card at the airport and load 20,000–30,000 won. It works on all-stop trains, buses and convenience stores."
        ]
      }
    ],
    "faq": [
      {
        "q": "Is AREX or the bus cheaper?",
        "a": "The all-stop AREX train is cheapest at about 4,750–5,350 won. The limousine bus costs 17,000 won but needs no transfer and stops closer to hotels, which is often worth the difference on a first arrival."
      },
      {
        "q": "What runs if I land at night?",
        "a": "Express trains stop around 22:48, so after that you have night buses and taxis. Night buses are far cheaper than a taxi but follow fixed routes — check that one stops near your accommodation before heading to the stand."
      },
      {
        "q": "Should I book AREX in advance?",
        "a": "Not required, but express trains have reserved seats and run only every 30–50 minutes, so booking ahead in peak season saves waiting for the next departure. All-stop trains need no booking; just tap your card."
      }
    ]
  },
  "hoc-tieng-han-bao-lau-du-hoc": {
    "title": "How long does it take to learn Korean for TOPIK 3 or 4?",
    "description": "How long to learn Korean for TOPIK 3 or 4 before studying abroad: a realistic 6–12 month plan by study hours, and whether to study in Vietnam or Korea.",
    "sections": [
      {
        "heading": "How long until TOPIK 3?",
        "paragraphs": [
          "For a complete beginner, **6–12 months** is the realistic range for TOPIK 3, depending on intensity. Studying four hours a day with a Korean university curriculum usually takes about **7–8 months**; two evening hours a day usually takes 12–18 months."
        ]
      },
      {
        "heading": "What separates TOPIK 3 from TOPIK 4?",
        "paragraphs": [
          "TOPIK II is scored out of 300: **120 points is level 3**, **150 is level 4**. There is no minimum per section, so a strong section can carry a weak one.",
          "Level 3 is enough for most Korean-taught undergraduate programmes and for a legal part-time job. Level 4 is the safer target: many top universities, medical programmes and scholarships ask for it, and lectures become easier to follow."
        ]
      },
      {
        "heading": "Plan by hours studied, not by feeling",
        "paragraphs": [
          "A Korean language term at a Korean university is typically **10 weeks and 200 hours**, four hours a day. Each level is therefore about 200 classroom hours, and going from zero to the end of level 3 is roughly **600 hours** — three terms, or about 7.5 months of continuous study.",
          "In Korea, one such term at Yonsei's Korean Language Institute costs **1,860,000 won** (2026), excluding textbooks. Add 750,000–1,000,000 won a month in living costs and three terms come to roughly 8–10 million won.",
          "In Vietnam the cost is far lower, but you have to build your own speaking environment. A good centre in Hanoi or Ho Chi Minh City can take you to TOPIK 3 in 9–12 months at three or four sessions a week."
        ],
        "table": {
          "head": [
            "Intensity",
            "Hours/week",
            "Time to TOPIK 3",
            "Note"
          ],
          "rows": [
            [
              "Full-time in Korea (D-4)",
              "20 hours",
              "~7.5 months",
              "3 terms, 600 hours"
            ],
            [
              "Language centre in Vietnam",
              "6–8 hours",
              "9–12 months",
              "Cheaper, practise speaking yourself"
            ],
            [
              "Self-study with a tutor",
              "4–6 hours",
              "12–18 months",
              "Easy to slip without mock tests"
            ],
            [
              "Already at TOPIK 2",
              "10–15 hours",
              "4–6 months",
              "Mostly past papers and writing"
            ]
          ]
        }
      },
      {
        "heading": "Study in Vietnam or take a D-4 course in Korea?",
        "paragraphs": [
          "Studying in Vietnam is cheap and safe, but lacks listening and speaking practice. Many students reach TOPIK 3 at home and still cannot follow a lecturer in their first month in Korea.",
          "A D-4 course in Korea gives you four hours a day of Korean, an academic environment and a feel for the university before switching to D-2. In exchange it costs several times more, and the D-4 file requires proof of **10 million won held for six months** in the capital region.",
          "For most people the sensible path is to reach TOPIK 2 or 3 in Vietnam, then take one D-4 term in Korea to adjust before starting a degree."
        ]
      },
      {
        "heading": "Three mistakes that slow the timeline",
        "paragraphs": [
          "First, studying grammar without speaking. TOPIK II tests writing and listening, but speaking reflexes decide whether you can actually live in Korea.",
          "Second, skipping timed mock tests. Many students practise question by question and only discover in the exam room that 70 minutes is not enough for the reading section.",
          "Third, registering late. There are only a few sittings a year and seats fill fast, so aim one sitting earlier than you need, leaving room for a second attempt."
        ]
      }
    ],
    "faq": [
      {
        "q": "Can I reach TOPIK 3 in six months from zero?",
        "a": "Yes, but it takes roughly 20 hours a week with a structured curriculum. At four hours a day, 600 classroom hours works out to about 7.5 months, so six months is tight and usually needs extra study outside class."
      },
      {
        "q": "Is TOPIK 3 enough for a scholarship?",
        "a": "It makes you eligible at many universities, but larger scholarships usually require TOPIK 4 or above. If lowering tuition is the goal, aim for level 4 rather than stopping at level 3."
      },
      {
        "q": "Should I take TOPIK in Vietnam or Korea?",
        "a": "Either is recognised. Vietnam is cheaper and you control the schedule; Korea has more sittings and is closer to campus. What matters is that your certificate is still valid when you apply."
      }
    ]
  },
  "kaist-postech-du-hoc-sinh": {
    "title": "KAIST and POSTECH: what international students get",
    "description": "KAIST and POSTECH waive tuition for admitted international students and pay a monthly stipend. 2026 costs, admission steps and campus life, explained.",
    "sections": [
      {
        "heading": "Is it hard for international students to get into KAIST and POSTECH?",
        "paragraphs": [
          "Not easy, but the payoff is unusually clear. Both schools **waive tuition for admitted international students**, and KAIST's published 2026 tuition of KRW 3,433,000 per semester is covered, along with a KRW 350,000 monthly stipend that covers living costs and insurance.",
          "The hard part is the file, not the money: transcripts, recommendation letters, essays and sometimes an interview. Both schools admit very few, so start at least nine months before the deadline."
        ]
      },
      {
        "heading": "Requirements and deadlines",
        "paragraphs": [
          "KAIST lists two rounds for 2027 entry: early applications 22 Sep–22 Oct 2026, regular 10 Nov 2026–14 Jan 2027, Korea time. Regular results are announced on 25 March 2027.",
          "Applications are submitted online with transcripts, recommendation letters and essays. **Interviews happen only if the school requests one**, so do not treat it as a mandatory stage.",
          "POSTECH runs its own admission and does not share a file with KAIST. You must submit two separate applications if you want to try both."
        ]
      },
      {
        "heading": "Tuition and scholarships: the real numbers",
        "paragraphs": [
          "KAIST's cost table lists tuition at KRW 3,433,000 per semester, or KRW 6,866,000 a year. National health insurance is KRW 76,390 a month, housing KRW 166,000 a month for a shared room, and a cafeteria meal KRW 5,000.",
          "The KAIST Scholarship covers eight semesters of tuition and pays KRW 350,000 a month. It is renewed if you keep **a GPA above 2.7 out of 4.3 after freshman year**, so track it from the first semester.",
          "POSTECH also covers full tuition for admitted international students, renewable for up to eight semesters if you meet its criteria. Its scholarship page does not publish a fixed stipend, so do not budget for one."
        ],
        "table": {
          "head": [
            "Cost at KAIST (2026)",
            "Amount"
          ],
          "rows": [
            [
              "Tuition per semester",
              "KRW 3,433,000"
            ],
            [
              "National health insurance",
              "KRW 76,390/month"
            ],
            [
              "Dormitory (2-person room)",
              "KRW 166,000/month"
            ],
            [
              "Cafeteria meal",
              "KRW 5,000/meal"
            ],
            [
              "Scholarship stipend",
              "KRW 350,000/month"
            ]
          ]
        }
      },
      {
        "heading": "Life in Daejeon and Pohang",
        "paragraphs": [
          "KAIST sits in Daejeon and POSTECH in Pohang. Both are mid-sized cities where **off-campus rent is cheaper than Seoul**, but part-time work is scarcer.",
          "Almost everyone lives in the dorm in year one because it is cheap and close to the labs. In year two, some students move to apartments near campus.",
          "Winters in Pohang are cold and windy; Daejeon is drier and better connected to Seoul. Neither is as loud as the capital."
        ]
      },
      {
        "heading": "Which school should you pick?",
        "paragraphs": [
          "KAIST has a broader program list and is strong in AI and semiconductors. POSTECH is smaller, focused on engineering and basic science, and suits students who want deep lab work.",
          "**Do not choose by ranking.** Read the faculty list and research topics, because the scholarship is the same but the research environment is very different."
        ],
        "items": [
          "Want more majors and a bigger city: KAIST",
          "Want a small campus and dense research: POSTECH",
          "Need a guaranteed scholarship from year one: both, but read the renewal rules"
        ]
      }
    ],
    "faq": [
      {
        "q": "Does KAIST require TOPIK?",
        "a": "KAIST's international admissions pages do not make TOPIK a mandatory requirement; academic records and English ability carry the weight. If you plan to study in Korean, ask the admissions office directly before applying."
      },
      {
        "q": "Can the scholarship be cut midway?",
        "a": "Yes. KAIST requires a GPA above 2.7 out of 4.3 after freshman year, and POSTECH sets renewal criteria for each scholarship type. Read the conditions before you accept."
      },
      {
        "q": "Can I work part-time at KAIST or POSTECH?",
        "a": "D-2 students may work within the hourly limits set by immigration law, but lab schedules at both schools are heavy. Do not build your budget around part-time income."
      }
    ]
  },
  "sky-truong-han-quoc-du-hoc-sinh": {
    "title": "SKY for international students: bars, fees and real odds",
    "description": "SNU costs KRW 2.44 million per semester in 2026, while Yonsei and Korea University charge KRW 3.8–5.4 million. TOPIK 3 minimums and honest odds.",
    "sections": [
      {
        "heading": "Is SKY as expensive as you think?",
        "paragraphs": [
          "Not really. SNU is public, so 2026 tuition is only KRW 2,442,000 per semester in the humanities and KRW 2,998,000 in engineering. Yonsei and Korea University are private and nearly double that, at roughly KRW 3.8–5.4 million per semester of study.",
          "In return, SKY offers alumni networks and corporate ties that provincial schools cannot match. **Tuition is only part of the equation**; the harder part is the application."
        ]
      },
      {
        "heading": "Entry bar: TOPIK 3 is the minimum",
        "paragraphs": [
          "SNU requires TOPIK level 3 or equivalent English scores. Yonsei also requires TOPIK 3, except for medicine, dentistry, pharmacy and nursing, which ask for level 5.",
          "Korea University sets TOPIK 3 as its minimum. But **meeting the bar does not mean admission**: international seats are few compared with the number of applicants.",
          "Grades, essays and extracurriculars decide most outcomes. Do not apply just because you have TOPIK 3."
        ]
      },
      {
        "heading": "2026 tuition: side by side",
        "paragraphs": [
          "The figures below are published tuition for one semester, taken from each school's official 2026 table. The first semester is higher because it includes an entrance fee.",
          "Note: **international students may pay a separate, higher rate** than the domestic table, and private schools raise that rate every year. Ask for the international fee sheet before you budget."
        ],
        "table": {
          "head": [
            "School",
            "Field",
            "Semester 1",
            "From semester 2"
          ],
          "rows": [
            [
              "SNU",
              "Humanities",
              "2,442,000",
              "2,442,000"
            ],
            [
              "SNU",
              "Engineering",
              "2,998,000",
              "2,998,000"
            ],
            [
              "Yonsei",
              "Humanities",
              "4,004,000",
              "3,809,000"
            ],
            [
              "Yonsei",
              "Engineering",
              "5,216,000",
              "5,021,000"
            ],
            [
              "Korea University",
              "Humanities",
              "4,059,000",
              "3,846,000"
            ],
            [
              "Korea University",
              "Engineering",
              "5,442,000",
              "5,229,000"
            ]
          ]
        }
      },
      {
        "heading": "Scholarships: which door is real?",
        "paragraphs": [
          "All three schools offer international scholarships judged on TOPIK and grades. Coverage ranges from partial to full, so **read the renewal terms** instead of only the first-year figure.",
          "The government's GKS scholarship is another route and covers living costs too, but it is far more competitive. Without GKS, plan to self-fund at least the first year."
        ]
      },
      {
        "heading": "What advantage is actually different?",
        "paragraphs": [
          "SKY's biggest value is **access to professors, labs and internships**. All three have ties to major conglomerates that provincial schools struggle to match.",
          "But if your goal is to work in engineering at low cost, a provincial national university makes more sense. **Do not pick SKY for the name alone.**"
        ]
      }
    ],
    "faq": [
      {
        "q": "Is TOPIK 3 enough for SKY?",
        "a": "Enough to apply, not enough to be sure. Check past cutoffs for the exact major you want, because each department admits at a different level."
      },
      {
        "q": "Is SNU easier because it is cheaper?",
        "a": "No. Tuition is low because SNU is public, while its competition rate is among the highest in Korea."
      },
      {
        "q": "Where should I learn Korean before SKY?",
        "a": "Studying at the language institute of your target school helps you learn the campus and the application process, but fees in Seoul are higher than in provincial cities."
      }
    ]
  },
  "dai-hoc-quoc-lap-tinh-han-quoc": {
    "title": "Provincial national universities: how much cheaper, what you trade",
    "description": "Kangwon charges KRW 1.71–2.31 million per semester in 2026, and Chungnam and Jeonbuk have frozen fees for 18 years. The real trade-offs.",
    "sections": [
      {
        "heading": "Should you choose a provincial national university?",
        "paragraphs": [
          "Yes, if cost is your priority. Kangwon's 2026 tuition is KRW 1,712,000 per semester in the humanities and KRW 2,218,000 in engineering, roughly half of what a private school in Seoul charges for the same field, with the same legal degree.",
          "In exchange, you get fewer English-taught classes, fewer part-time jobs and a thinner recruiting network. **The degree is still a four-year bachelor's**, with the same legal standing."
        ]
      },
      {
        "heading": "2026 tuition at a few schools",
        "paragraphs": [
          "Kangwon has frozen tuition for a 17th straight year. Per semester: humanities KRW 1,712,000, natural sciences KRW 2,100,000, engineering KRW 2,218,000, arts KRW 2,309,000.",
          "Chungnam and Jeonbuk also froze 2026 tuition, the 18th year in a row. Department-level figures must come from each school's table; **the national university average is KRW 4,265,841 a year** according to Study in Korea, accessed December 2026.",
          "These are published rates for domestic students. International students may be charged a separate schedule, so ask the international office before you calculate."
        ],
        "table": {
          "head": [
            "Field at Kangwon (2026)",
            "Tuition per semester"
          ],
          "rows": [
            [
              "Humanities and social sciences",
              "KRW 1,712,000"
            ],
            [
              "Natural sciences",
              "KRW 2,100,000"
            ],
            [
              "Engineering",
              "KRW 2,218,000"
            ],
            [
              "Arts and physical education",
              "KRW 2,309,000"
            ]
          ]
        }
      },
      {
        "heading": "Living costs outside Seoul",
        "paragraphs": [
          "Housing is the biggest difference. A school dorm costs less than a room in Seoul, and you avoid a deposit of tens of millions of won.",
          "Food and transport are cheaper too. **But do not count on part-time work from the first semester**, because jobs for international students are scarce in provincial cities.",
          "Without a scholarship, prepare a budget for the first 12 months, covering two semesters of tuition plus living costs. The total depends on the city and on whether you stay in a dorm or rent outside."
        ]
      },
      {
        "heading": "Advantages",
        "paragraphs": [
          "The clearest strengths are cost and comfort. Campuses are spacious, dorms are easy to get, and professors are more accessible than at large schools."
        ],
        "items": [
          "Low tuition that rises slowly",
          "Dorms are cheap and available",
          "Small classes, approachable professors",
          "Less internal competition for scholarships"
        ]
      },
      {
        "heading": "Drawbacks",
        "paragraphs": [
          "The weakness is opportunity. Fewer English-taught courses, fewer companies recruiting on campus, and distance makes Seoul interviews harder."
        ],
        "items": [
          "Few English-taught programs",
          "Few part-time jobs",
          "Thin recruiting network",
          "Long trips if you want Seoul on weekends"
        ]
      },
      {
        "heading": "Which province?",
        "paragraphs": [
          "Kangwon's main campus is in Chuncheon, the closest of the three to Seoul. Chungnam is in Daejeon and Jeonbuk in Jeonju.",
          "**Do not choose by province name.** Compare the department, the faculty and the tuition for the exact major you want, because quality gaps within a narrow field are large."
        ]
      }
    ],
    "faq": [
      {
        "q": "Will provincial national tuition rise?",
        "a": "All three have frozen or cut tuition for years: Kangwon for 17 years, Chungnam and Jeonbuk for 18 as of 2026. Nothing guarantees that continues."
      },
      {
        "q": "Are there scholarships for international students?",
        "a": "Yes. Each school runs its own program, usually based on TOPIK and grades, so ask the international office before applying."
      },
      {
        "q": "Is part-time work harder outside Seoul?",
        "a": "Clearly harder than in Seoul. If you need income, pick a school near an industrial zone or a large city such as Daejeon."
      }
    ]
  },
  "cao-dang-2-nam-han-quoc": {
    "title": "Two-year colleges in Korea: degree, fees and transfer",
    "description": "Korean vocational colleges take two to three years and average KRW 6.1 million a year in private fees. How transfer works and who should choose this path.",
    "sections": [
      {
        "heading": "What is a two-year college in Korea?",
        "paragraphs": [
          "It is a 전문대학, awarding an associate degree after two years; some fields such as nursing or physical therapy take three. Nationwide average tuition is KRW 6,109,570 a year at private colleges and KRW 1,884,132 at public colleges, according to Study in Korea.",
          "This is a sensible route if you want vocational training, to start work early, or a stepping stone into a four-year university. It also suits people already working who want to retrain in a trade."
        ]
      },
      {
        "heading": "What degree do you get?",
        "paragraphs": [
          "You graduate with a 전문학사, an associate degree. **It is not a bachelor's degree**, even though people often call both of them college.",
          "Two paths open from there: transfer into year three of a four-year university, or take a two-year 전공심화과정 at the college itself to earn a bachelor's. Both add two more years of study.",
          "The 전공심화과정 is defined in Korea's Higher Education Act and **awards a degree equivalent to a four-year bachelor's**, but only some fields and some colleges offer it. If your field is not covered, plan on a transfer instead."
        ]
      },
      {
        "heading": "Tuition compared with four-year universities",
        "paragraphs": [
          "Private colleges are not much cheaper than private universities, but public colleges are far cheaper. These are the national averages per year from Study in Korea, accessed December 2026.",
          "The figures are nationwide averages and exclude entrance fees and insurance. **Health and arts programs run well above the average.**"
        ],
        "table": {
          "head": [
            "Institution type",
            "Average tuition per year"
          ],
          "rows": [
            [
              "Public college",
              "KRW 1,884,132"
            ],
            [
              "Private college",
              "KRW 6,109,570"
            ],
            [
              "Public four-year university",
              "KRW 4,265,842"
            ],
            [
              "Private four-year university",
              "KRW 7,625,336"
            ]
          ]
        }
      },
      {
        "heading": "Transferring to a university: what to prepare",
        "paragraphs": [
          "Each university sets its own rules on credits, GPA and TOPIK. **There is no nationwide standard**, so ask the target school's academic office from your first year.",
          "Transfer usually starts in year three, not year one, which saves you two years. But the target major must be close to what you studied, or you will repeat many courses. Ask the target school how many credits it will accept before you apply."
        ]
      },
      {
        "heading": "Which fields are worth it?",
        "paragraphs": [
          "Health and hands-on technical fields have the steadiest hiring demand. Culinary, baking and design suit you if you already have practical skills."
        ],
        "items": [
          "Nursing, physical therapy, dental hygiene (3 years)",
          "Culinary arts, baking, barista training",
          "IT, design, smart manufacturing",
          "Early childhood education"
        ]
      },
      {
        "heading": "Who is this path for?",
        "paragraphs": [
          "It fits a tight budget, a preference for practice over theory, and a plan to work within two or three years. Decide on the field before you apply, because switching after year one costs time.",
          "It does not fit research ambitions, an immediate master's, or careers that require a four-year degree for licensing. For those goals, a four-year university remains the better route."
        ]
      }
    ],
    "faq": [
      {
        "q": "Is the associate degree recognized in Vietnam?",
        "a": "The degree is issued by a Korean college, and you need to complete degree recognition procedures in Vietnam to use it for further study or exams. Check the list of recognized schools before applying."
      },
      {
        "q": "Can college students get a D-2 visa?",
        "a": "Yes, associate programs use the D-2-1 visa. Its validity follows the program length and must be extended in Korea."
      },
      {
        "q": "Can I work while studying?",
        "a": "Yes, but hourly limits depend on your Korean level and program type. Do not count part-time income in your first-year financial plan."
      }
    ]
  },
  "truong-ngon-ngu-han-quoc-chon": {
    "title": "Choosing a Korean language school: fees and how to pick",
    "description": "Korean language institutes cost about KRW 1.5–1.9 million per 10-week term in 2026. Yonsei vs SNU, schedules and how to choose the right program.",
    "sections": [
      {
        "heading": "Choosing a language school: price is not the whole story",
        "paragraphs": [
          "One 10-week term costs KRW 1.5–1.9 million: Yonsei charges KRW 1,860,000, SNU charges KRW 1,800,000 for mornings and KRW 1,650,000 for afternoons. The gap is small, so **goal and location matter more than the price tag**, because the schedule decides your free hours.",
          "For the same money you can sit in a large class in central Seoul or a smaller one at a provincial university. What decides it is what you need after the course."
        ]
      },
      {
        "heading": "Fees and schedules in 2026",
        "paragraphs": [
          "Yonsei KLI charges KRW 1,860,000 per term plus a non-refundable KRW 120,000 application fee. Each term runs 10 weeks and 200 hours, four terms a year, five days a week.",
          "SNU LEI has three rates: KRW 1,800,000 for mornings, KRW 1,650,000 for afternoons and KRW 1,450,000 for the research track. **Afternoons are KRW 150,000 cheaper** but end at 17:50, which rules out afternoon shifts.",
          "Both split students into six levels aligned with TOPIK. Yonsei states that classes with fewer than 11 students may not open."
        ],
        "table": {
          "head": [
            "School",
            "Tuition per term",
            "Note"
          ],
          "rows": [
            [
              "Yonsei KLI",
              "KRW 1,860,000",
              "+KRW 120,000 application fee"
            ],
            [
              "SNU LEI (morning)",
              "KRW 1,800,000",
              ""
            ],
            [
              "SNU LEI (afternoon)",
              "KRW 1,650,000",
              ""
            ],
            [
              "SNU LEI (research)",
              "KRW 1,450,000",
              ""
            ]
          ]
        }
      },
      {
        "heading": "Choose by goal",
        "paragraphs": [
          "If you aim for a Seoul university, studying at that school's own institute helps: you learn the campus, the teachers and the application process. That matters if you plan to apply right after the course.",
          "If you want TOPIK quickly at low cost, provincial universities are notably cheaper. **Private academies are cheaper still but cannot sponsor a D-4 visa.**"
        ],
        "items": [
          "Targeting SKY: Yonsei KLI or SNU LEI",
          "Tight budget: a national university institute outside Seoul",
          "Small classes, flexible hours: private academies (no D-4)"
        ]
      },
      {
        "heading": "What few people mention",
        "paragraphs": [
          "Tuition can rise mid-course. SNU LEI states that if fees increase, students pay the difference even after payment, so budget an extra 5–10%.",
          "Spring and autumn terms fill early, especially at top schools. **Do not wait for the deadline**, because the system closes automatically and accepts no late entries.",
          "Switching schools after enrolling is hard: SNU LEI states you cannot move to another institution after cancelling enrollment. A wrong choice costs a term."
        ]
      },
      {
        "heading": "How to apply",
        "paragraphs": [
          "Apply online and upload a photo, passport and high school diploma. Yonsei requires notarization by the **country that issued the document**, not your nationality.",
          "Once admitted, the school issues an acceptance letter for your D-4 visa. Keep tuition receipts and financial documents, because the visa file requires them."
        ]
      }
    ],
    "faq": [
      {
        "q": "How long does it take to reach TOPIK 3?",
        "a": "There is no single answer: each level usually maps to one 10-week term, and speed depends on where you start."
      },
      {
        "q": "Can I switch from D-4 to D-2?",
        "a": "Yes, if you are admitted to a university or college. You need the acceptance letter and financial documents to change your status in Korea."
      },
      {
        "q": "Morning or afternoon classes?",
        "a": "Mornings cost KRW 150,000 more per term at SNU but finish at 13:00, leaving the afternoon for self-study or work."
      }
    ]
  },
  "doi-visa-d4-sang-d2": {
    "title": "Switching from D-4 to D-2 in Korea: requirements, documents and timing",
    "description": "Already studying Korean in Korea with an admission letter? See the requirements, documents, 135,000 won fee and timing for switching from D-4 to D-2.",
    "sections": [
      {
        "heading": "Can you switch from D-4 to D-2 inside Korea?",
        "paragraphs": [
          "Yes. If you hold a D-4-1 visa and have been admitted to a degree programme, you apply to change your status of stay at the immigration office covering your address, without flying home for a new visa. Your D-4 must still be valid, you need the admission letter, and you must prove you can fund your first year."
        ]
      },
      {
        "heading": "What you need before applying",
        "paragraphs": [
          "Immigration weighs three things: a genuine admission, genuine money, and a clean language-course record. **If one of the three is missing, the file is held or sent back.**"
        ],
        "items": [
          "D-4 still valid on the filing date, with no immigration violations on record.",
          "A standard admission letter (표준입학허가서) from the university, usually valid for 3 months.",
          "Proof of funds: a bank balance certificate in your name, with a traceable source.",
          "An attendance rate that meets the school's and the office's threshold; below 80% usually triggers a written explanation.",
          "No part-time work without the immigration office's permission."
        ]
      },
      {
        "heading": "Documents for the status change",
        "paragraphs": [
          "The list below follows Yonsei University's Graduate School guidance for D-4 students moving to D-2. Each school adds or drops items, so check with the international office first."
        ],
        "table": {
          "head": [
            "Document",
            "Note"
          ],
          "rows": [
            [
              "Application form + 3.5 x 4.5 cm photo",
              "Taken within 6 months, white background"
            ],
            [
              "Passport and D-4 alien registration card",
              "Hand in the old card, receive a new one"
            ],
            [
              "Standard admission letter",
              "Issued within the last 3 months"
            ],
            [
              "Language-course enrolment certificate and transcript",
              "The school may waive these if the data is already in FIMS"
            ],
            [
              "Proof of residence",
              "Lease, dormitory confirmation, or a residence provision form"
            ],
            [
              "Fee",
              "135,000 won, including the new residence card"
            ]
          ]
        }
      },
      {
        "heading": "When to file so you never fall out of status",
        "paragraphs": [
          "File before the D-4 expires and before classes start. In practice, **apply 1–2 months early**, because HiKorea appointment slots fill up in January–February and July–August."
        ],
        "items": [
          "Yonsei lists 5–6 weeks of processing, holidays included.",
          "You may not leave Korea while the application is pending.",
          "If the D-4 expires long before the semester starts, you may have to go home and apply for D-2 at the embassy."
        ]
      },
      {
        "heading": "Common risks and how to avoid them",
        "paragraphs": [
          "Most files are returned over order and timing, not missing paper. **Attending every class until the last day of your language course** is the cheapest way to avoid losing a semester."
        ],
        "items": [
          "Attendance below 80%, or an F grade with no explanation: risk of refusal.",
          "Moving house without reporting the new address within 14 days: a fine and a slower file.",
          "A sudden jump in your bank balance just before filing: a request to explain the source.",
          "Working without a permit on D-4: you can be barred from switching to D-2."
        ]
      }
    ],
    "faq": [
      {
        "q": "Do I have to go back to Vietnam to switch from D-4 to D-2?",
        "a": "No, as long as your D-4 is valid and you hold an admission letter. You file at the immigration office for your address. You only need to go home if the visa expires long before the semester begins."
      },
      {
        "q": "How long does it take?",
        "a": "Yonsei University's guidance lists 5–6 weeks from filing, holidays included. Peak season can take longer, so apply 1–2 months early."
      },
      {
        "q": "Can I travel abroad while waiting?",
        "a": "Better not. Both Yonsei and the immigration office advise against leaving Korea until the change is complete, because you have no valid residence card to re-enter with."
      }
    ]
  },
  "gia-han-visa-d2-han-quoc": {
    "title": "D-2 visa extension in Korea: when to apply, documents, fees and refusals",
    "description": "D-2 extensions open 4 months before expiry and cost 50,000–60,000 won. See the documents, processing time and the four mistakes that get files refused.",
    "sections": [
      {
        "heading": "When can you apply for an extension?",
        "paragraphs": [
          "HiKorea accepts applications from **4 months before the expiry date up to the expiry date itself**. Filing late brings a fine; filing too early is not accepted. Book a HiKorea slot in advance, because February and August are always full."
        ]
      },
      {
        "heading": "Documents to prepare",
        "paragraphs": [
          "The list below follows Inha University's International Center guidance for undergraduate and graduate D-2 students. Other schools may ask for more."
        ],
        "items": [
          "Extension application form (no photo needed unless you are reissuing your residence card).",
          "Passport and alien registration card.",
          "Certificate of enrolment.",
          "Transcript; two or more F grades require a written explanation.",
          "Tuition payment receipt or scholarship certificate.",
          "Proof of residence showing the address, tenant name and lease period."
        ]
      },
      {
        "heading": "Fees and processing time",
        "paragraphs": [
          "Applying in person costs **60,000 won**; applying online through HiKorea costs **50,000 won**. These are the figures on Inha University's current guidance page, in line with the Ministry of Justice fee schedule."
        ],
        "table": {
          "head": [
            "Method",
            "Fee",
            "Processing"
          ],
          "rows": [
            [
              "In person at the immigration office",
              "60,000 won",
              "2–3 weeks"
            ],
            [
              "Online on HiKorea",
              "50,000 won",
              "2–3 weeks"
            ],
            [
              "Reissuing the residence card",
              "+30,000 won",
              "By appointment"
            ]
          ]
        }
      },
      {
        "heading": "Why files get refused",
        "paragraphs": [
          "The most common reasons are **grades and money flow**, not forged paper. The officer reads your transcript, attendance and bank statements together, so one F or one unexplained deposit is enough to stall the file."
        ],
        "items": [
          "A GPA below 2.0, or too many F grades with no explanation.",
          "Insufficient balance, or money transferred in by someone else right before filing.",
          "Studying beyond the standard programme length without your supervisor's confirmation.",
          "Filing after expiry: a fine of at least 100,000 won and possibly an order to leave."
        ]
      },
      {
        "heading": "How to prepare so you never queue twice",
        "paragraphs": [
          "One morning at the international office is enough if you know what to ask for. **Request the enrolment certificate, transcript and tuition receipt together**, then check that the address on your lease matches the one you reported."
        ],
        "items": [
          "Check the expiry date on your residence card, not just the visa in your passport.",
          "File online at least one day before expiry, because the system closes outside business hours.",
          "Keep 10,000,000 won in the account if you are studying beyond the standard length, and do not withdraw it before the decision."
        ]
      }
    ],
    "faq": [
      {
        "q": "Can I extend online?",
        "a": "Yes. HiKorea has an extension service for registered foreigners at 50,000 won, 10,000 won cheaper than in person. The system only accepts small image or PDF files, so scan clearly first."
      },
      {
        "q": "What happens if I file one day late?",
        "a": "You pay a fine. Inha University lists a minimum of 100,000 won for filing after expiry, and it grows with the number of days. If you are already late, go and file immediately."
      },
      {
        "q": "Can I go back to Vietnam while the extension is pending?",
        "a": "Better not. Inha states you may not leave Korea before processing is complete, because you do not yet have the new residence card and may be stopped at re-entry."
      }
    ]
  },
  "kham-suc-khoe-visa-du-hoc-han": {
    "title": "Health checks and TB tests for a Korean student visa",
    "description": "D-2 and D-4 applicants must submit a TB certificate from a designated hospital, valid for 3 months. See where to test, what it costs and which papers matter.",
    "sections": [
      {
        "heading": "Is a health check mandatory?",
        "paragraphs": [
          "What is mandatory is the **tuberculosis certificate**, not a general health check. The Korean Embassy in Vietnam requires it for long-term visas over 90 days, issued by a hospital on its designated list, and it is valid for only 3 months."
        ]
      },
      {
        "heading": "Two different certificates, do not mix them up",
        "paragraphs": [
          "Many applicants hand in a general health check and get the file returned. **The general check is a university requirement; the TB certificate is an embassy requirement.**"
        ],
        "table": {
          "head": [
            "Item",
            "TB test",
            "General health check"
          ],
          "rows": [
            [
              "Used for",
              "Long-term visa",
              "University file, if required"
            ],
            [
              "Where",
              "Designated hospitals only",
              "Any hospital"
            ],
            [
              "Content",
              "Chest X-ray, sometimes a sputum test",
              "Examination on the school's form"
            ],
            [
              "Validity",
              "3 months",
              "Usually 3–6 months"
            ]
          ]
        }
      },
      {
        "heading": "Where to get tested",
        "paragraphs": [
          "The embassy and each consulate publish their own hospital list by the region where you file. The list is updated, so call ahead to confirm."
        ],
        "items": [
          "North: National Lung Hospital, Hong Ngoc Yen Ninh, Hanoi Family Medical Practice.",
          "Central: Da Nang Hospital for Women and Children, Family Hospital Da Nang.",
          "South: Phuoc An Medical Center, University Medical Center HCMC.",
          "Costs run about 120,000–500,000 VND, depending on the hospital and whether a sputum test is needed."
        ]
      },
      {
        "heading": "Validity and turnaround",
        "paragraphs": [
          "The TB certificate is valid for **3 months from the issue date**, counted to the visa filing date, not the flight date. So do not test too early."
        ],
        "items": [
          "Results usually take 3–5 working days.",
          "Ask for 2–3 bilingual Vietnamese–English copies, in case the university wants one.",
          "Bring your passport and ID card; some hospitals also ask for a photo.",
          "If the X-ray looks abnormal, the hospital will order a sputum test and it takes longer."
        ]
      },
      {
        "heading": "Do you need another test after arriving?",
        "paragraphs": [
          "Not for everyone, but when you change status or extend your stay the immigration office may ask for a fresh TB certificate. Since 2020, Korea has applied this requirement to nationals of 35 high-burden countries, Vietnam included."
        ]
      }
    ],
    "faq": [
      {
        "q": "How long is the TB certificate valid?",
        "a": "3 months from the issue date, according to the Korean Embassy in Vietnam's validity table. It is counted to the filing date, so testing 2–4 weeks before you submit is reasonable."
      },
      {
        "q": "Can I test at a hospital near my home?",
        "a": "No. The embassy only accepts certificates from hospitals on its designated list, published on the embassy website. A certificate from any other hospital is worthless for the visa."
      },
      {
        "q": "Can I get a visa if I had TB and was cured?",
        "a": "Yes, if the certificate shows no active TB now. Korea manages cases rather than banning anyone who ever had the disease; only drug-resistant cases face restrictions on stay."
      }
    ]
  },
  "ly-lich-tu-phap-du-hoc-han-quoc": {
    "title": "Criminal record checks for a Korean student visa: needed or not",
    "description": "D-2 and D-4 visas usually do not require a criminal record certificate. See when it is mandatory, where to get it, the 200,000 VND fee and legalisation.",
    "sections": [
      {
        "heading": "Does a Korean student visa need a criminal record check?",
        "paragraphs": [
          "Usually **not**. The Korean Embassy in Vietnam's D-2 and D-4 document list contains only the admission letter and the university's business registration, with no criminal record certificate. The certificate is mandatory for the F-6 marriage visa and several work visas."
        ]
      },
      {
        "heading": "Which categories actually need it",
        "paragraphs": [
          "Do not order one before checking that you need it. **The certificate is valid for 3 months**, so only apply if your category appears below."
        ],
        "table": {
          "head": [
            "Visa category",
            "Certificate required?"
          ],
          "rows": [
            [
              "D-2, D-4 study",
              "Not on the document list"
            ],
            [
              "F-6-1 marriage, F-6-2 child rearing",
              "Yes, original"
            ],
            [
              "E-8, E-9, E-10, H-2 work",
              "Yes"
            ],
            [
              "C-3 tourism and family visits",
              "No"
            ]
          ]
        }
      },
      {
        "heading": "Where to get the No. 2 criminal record certificate",
        "paragraphs": [
          "You file at the provincial or city police office where you live, or online through the national public service portal. **The fee is 200,000 VND per person per request, and processing takes 10 days** from a valid application."
        ],
        "items": [
          "Bring your passport, ID card and proof of residence.",
          "Do not rely on the electronic copy: since 2026 the embassy and KVAC accept only originals with a red seal and a handwritten signature.",
          "If you have a criminal record, attach a notarised Korean or English translation; a clean certificate needs no translation."
        ]
      },
      {
        "heading": "Legalisation or just an apostille",
        "paragraphs": [
          "For Korean authorities, since **11 September 2026** a Vietnamese criminal record certificate only needs an apostille from Vietnam's Ministry of Foreign Affairs, not consular legalisation at the Korean Embassy."
        ],
        "items": [
          "Apostilles are issued by the Ministry of Foreign Affairs or its authorised offices.",
          "Korean-issued documents used in Vietnam need an apostille through apostille.go.kr.",
          "Always ask the receiving office first, because the embassy, KVAC and universities can differ."
        ]
      },
      {
        "heading": "If you have lived in Korea before",
        "paragraphs": [
          "In that case you need the Korean police certificate, called 범죄·수사경력 회보서, not the Vietnamese one. **Apply through the Korean Embassy in Hanoi or the Consulate General in Ho Chi Minh City; it is free and takes about 14 working days.**"
        ]
      }
    ],
    "faq": [
      {
        "q": "Do I need a criminal record certificate for a student visa?",
        "a": "Under the Korean Embassy in Vietnam's document list, D-2 and D-4 do not require one. You need the admission letter and the university's business registration instead."
      },
      {
        "q": "How long is the certificate valid?",
        "a": "The embassy accepts only certificates issued within the last 3 months. Do not apply too early, and remember that the electronic version is not accepted."
      },
      {
        "q": "Can I get a student visa with a criminal record?",
        "a": "There is no absolute ban, but the file is scrutinised more closely and the embassy may ask for an explanation. If the certificate shows a record, attach a notarised translation with the original."
      }
    ]
  },
  "bao-lanh-tham-than-han-quoc": {
    "title": "Inviting your parents to visit you as a student in Korea: which visa, which papers",
    "description": "Parents visiting a student in Korea usually use C-3-1, staying up to 90 days per trip. See documents for both sides, fees, timing and what to watch.",
    "sections": [
      {
        "heading": "How long can your parents stay?",
        "paragraphs": [
          "The usual route is **C-3-1 short-term family visit**: up to 90 days per stay, with a single-entry visa valid for 3 months. Parents of master's or doctoral students may qualify for F-1-15, with the stay period set by the immigration office; a spouse and minor children use F-3."
        ]
      },
      {
        "heading": "Pick the right category first",
        "paragraphs": [
          "Choosing the wrong category is a common reason files are returned. **C-3-1 is for short visits and does not allow work**, so do not plan a long stay around extending it."
        ],
        "table": {
          "head": [
            "Category",
            "Who qualifies",
            "Duration"
          ],
          "rows": [
            [
              "C-3-1",
              "Parents and relatives visiting",
              "Up to 90 days per stay"
            ],
            [
              "F-1-15",
              "Parents of master's or doctoral students",
              "Long-term, at the office's discretion"
            ],
            [
              "F-3",
              "Spouse and minor children",
              "Tied to the main visa holder"
            ]
          ]
        }
      },
      {
        "heading": "Documents from you, the inviter",
        "paragraphs": [
          "You are the inviter, so your papers carry half the file. **The invitation letter must state the purpose, the dates and who pays**, and you should commit to your parents' return."
        ],
        "items": [
          "Original invitation letter, signed, naming the relationship and the stay period.",
          "Certificate of enrolment plus a transcript or student ID.",
          "Copies of your passport and residence card.",
          "Proof of address: lease or dormitory confirmation.",
          "Bank statements if you are covering their costs."
        ]
      },
      {
        "heading": "Documents from your parents",
        "paragraphs": [
          "The Vietnamese side follows the KVAC checklist for the office where they file. **Proof of relationship is questioned most often**, so use a birth certificate copy with the Ministry of Justice stamp."
        ],
        "items": [
          "Passport valid at least 6 months, ID card original and copy.",
          "Visa application form and a 3.5 x 4.5 cm white-background photo taken within 6 months.",
          "Your birth certificate or the family household book, with a notarised translation if needed.",
          "Proof of funds: 6 months of bank statements, employment letter or business registration.",
          "CT07 residence confirmation if they file outside their registered province."
        ]
      },
      {
        "heading": "Fees, timing and the easy ways to lose the visa",
        "paragraphs": [
          "The short-term visa fee is **USD 30 single entry and USD 50 multiple entry**, plus a 390,000 VND KVAC handling fee if they file through a centre. Processing usually takes 10–17 working days."
        ],
        "items": [
          "There is no expedited service, so do not file at the last minute.",
          "The passport is held during processing, so do not plan other travel.",
          "Staying past 90 days or working on C-3-1 will affect their next visa application."
        ]
      }
    ],
    "faq": [
      {
        "q": "Can my parents stay with me for a whole year?",
        "a": "Not on C-3-1, which allows up to 90 days per stay. If you are a master's or doctoral student, look at F-1-15; otherwise plan repeated short visits."
      },
      {
        "q": "Do they need an invitation letter from the university?",
        "a": "Not necessarily. Your own invitation letter, with your enrolment certificate and residence card, is enough to prove you are studying legally in Korea."
      },
      {
        "q": "How long until the visa is issued?",
        "a": "About 10–17 working days depending on the office and category, based on the embassy and consulate processing times published in 2026. A file with missing papers gets a request for more and takes longer."
      }
    ]
  },
  "xin-phep-lam-them-han-quoc": {
    "title": "Part-time work permit in Korea: documents, where to apply, processing time",
    "description": "You must get a part-time work permit (시간제취업허가) before you start: contract, school confirmation, a HiKorea filing, about 10 days and no fee.",
    "sections": [
      {
        "heading": "Apply first, and never start work before approval",
        "paragraphs": [
          "You must get your school's confirmation and the immigration office's approval **before your first working day**. The main documents are your passport, residence card, employment contract, the school's confirmation form and proof of Korean ability. You file on HiKorea or at the immigration office; the fee is **0 won** and processing normally takes **10 days**."
        ]
      },
      {
        "heading": "Documents to prepare, in order",
        "paragraphs": [
          "Order matters more than volume: you need a job offer first, then the school's confirmation. **The employment contract must state the workplace, duties, term, wage and weekly hours**; a missing item can trigger a request for more documents.",
          "D-4-1 holders may only apply after **6 months** from entry or from the date their status changed. D-2 students normally need a grade point average of **2.0** or higher on their school's scale for the previous semester."
        ],
        "items": [
          "Passport and valid residence card (외국인등록증)",
          "Application for permission for activities outside your status (통합신청서)",
          "International student part-time work confirmation form (외국인 유학생 시간제취업 확인서), signed by the international office",
          "Standard employment contract signed by both parties",
          "Transcript or attendance certificate for the previous semester",
          "TOPIK, KIIP or Sejong certificate if you rely on it for extra hours",
          "Copy of the employer's business registration certificate"
        ]
      },
      {
        "heading": "Where to apply and how long it takes",
        "paragraphs": [
          "The **10-day** figure is typical, not guaranteed; an incomplete file or an occupation that needs review can stretch it to **2 months**. While you wait you **must not start work**, even if the contract already shows a start date.",
          "The part-time work permit is free for D-2 and D-4-1 holders under HiKorea's guidance. If you apply in person, book a slot on HiKorea first so you do not have to come back a second time."
        ],
        "table": {
          "head": [
            "Method",
            "Where",
            "Processing time"
          ],
          "rows": [
            [
              "Online",
              "HiKorea → 전자민원 → permission for activities outside status",
              "About 10 days"
            ],
            [
              "In person",
              "Immigration office covering your address, by appointment",
              "About 10 days"
            ],
            [
              "Cases needing investigation",
              "Immigration office",
              "Up to 2 months"
            ]
          ]
        }
      },
      {
        "heading": "How long the permit lasts, and changing workplaces",
        "paragraphs": [
          "The permit is tied to **one workplace, one job and one period**, for up to 1 year and up to 2 workplaces. Changing employers or moving to another branch requires a new permit before you start.",
          "Many students assume the old permit still covers them and simply move to a new shop; that is **unauthorised work** and can draw a fine of up to **30 million won** or deportation. Keep a copy of the permit on your phone so an employer can check it."
        ]
      },
      {
        "heading": "Mistakes that delay or sink an application",
        "paragraphs": [
          "If your file is returned, you usually only need to add documents and can reapply. But **the waiting time still counts against your plans**, so prepare before you sign a contract."
        ],
        "items": [
          "Business registration lists 제조업 or 건설업: both are restricted, even if you only make drinks",
          "Start date is too close to the filing date; set it at least 2 weeks later",
          "Working more hours than approved, including voluntary overtime",
          "Not declaring a second workplace; hours are added together across jobs",
          "A school confirmation form without the responsible officer's signature"
        ]
      }
    ],
    "faq": [
      {
        "q": "Can I work while waiting for the result?",
        "a": "No. You may only start after approval; working earlier is treated as unauthorised employment."
      },
      {
        "q": "How much does the permit cost?",
        "a": "For D-2 and D-4-1 holders the fee is waived (0 won) under HiKorea's guidance."
      },
      {
        "q": "Do I need a new permit to change part-time jobs?",
        "a": "Yes. When the employer or workplace changes, you need a new permit before your first day at the new place."
      }
    ]
  },
  "gioi-han-gio-lam-theo-topik": {
    "title": "Part-time work hour limits by TOPIK level and degree in 2026",
    "description": "First- and second-year undergraduates need TOPIK 3, third- and fourth-year students and postgraduates need TOPIK 4 to work 25-30 hours a week; below that, the limit is 10-15 hours.",
    "sections": [
      {
        "heading": "Hours depend on TOPIK, not just your degree level",
        "paragraphs": [
          "On a D-2 visa, first- and second-year undergraduates need **TOPIK 3**, while third- and fourth-year students and postgraduates need **TOPIK 4**. If you meet the standard you may work **25 hours a week** (30 for master's and doctoral students) on weekdays; if not, the limit is **10 hours** (15 for postgraduates). Weekends and holidays are unrestricted if you meet the standard."
        ]
      },
      {
        "heading": "Detailed hours table by degree level",
        "paragraphs": [
          "The table below applies to **2026**. The **preferential** column applies to certified universities (인증대학), students with an A average in the previous semester, or those with TOPIK 5 or higher. It is not added automatically: the number printed on your permit is the one you must follow."
        ],
        "table": {
          "head": [
            "Course",
            "Korean requirement",
            "Below standard",
            "Meets standard (weekdays)",
            "Preferential (weekdays)"
          ],
          "rows": [
            [
              "D-4-1 language course",
              "TOPIK 2 / KIIP 2",
              "10 hours/week",
              "20 hours/week",
              "25 hours/week"
            ],
            [
              "Associate degree (전문학사)",
              "TOPIK 3 / KIIP 3",
              "10 hours/week",
              "25 hours/week",
              "30 hours/week"
            ],
            [
              "Bachelor's years 1-2",
              "TOPIK 3 / KIIP 3",
              "10 hours/week",
              "25 hours/week",
              "30 hours/week"
            ],
            [
              "Bachelor's years 3-4",
              "TOPIK 4 / KIIP 4",
              "10 hours/week",
              "25 hours/week",
              "30 hours/week"
            ],
            [
              "Master's and doctoral",
              "TOPIK 4 / KIIP 4",
              "15 hours/week",
              "30 hours/week",
              "35 hours/week"
            ]
          ]
        }
      },
      {
        "heading": "Why some sources say 20 hours and others 25",
        "paragraphs": [
          "You will see both numbers because the rule changed in **July 2023**: the base figure for associate and bachelor's degrees rose from 20 to **25 hours a week**. Older articles and forms still show 20, so check your school's latest guidance.",
          "Some certified universities print 30 hours for undergraduates and 35 for postgraduates because the preferential allowance is already included. If your school is not in that category, the correct figures are 25 and 30."
        ]
      },
      {
        "heading": "Weekends, public holidays and vacations",
        "paragraphs": [
          "For D-2 students who meet the Korean standard, **Saturday, Sunday, public holidays and vacations carry no hours cap** under immigration rules. That does not mean any job is allowed: the workplace, duties and dates must still match the permit.",
          "D-4-1 students **do not** get the unlimited weekend rule. Your total weekly hours, including Saturday and Sunday, must stay within the approved 20 or 10 hours.",
          "If you work at two places, the hours are **added together** for the weekly limit, not counted separately. Declare both workplaces in your application."
        ]
      },
      {
        "heading": "Special cases that are easy to get wrong",
        "paragraphs": [
          "If one of these applies, do not infer the answer from the table; ask your international office and call **1345** before signing a contract. Do not assume your old hours still apply if you have changed degree level or transferred schools."
        ],
        "items": [
          "Master's or doctoral students who finished coursework and are writing a thesis: up to 30 hours a week, without the unlimited weekend and vacation rule",
          "Students without TOPIK in an English-track programme may use TOEFL iBT 71, IELTS 5.5 or CEFR B2 instead",
          "D-4-1 Korean language students may only apply after 6 months from entry",
          "Students whose studies were extended for missing credits are not eligible for a work permit"
        ]
      },
      {
        "heading": "What happens if you exceed the hours",
        "paragraphs": [
          "Working beyond the permit is treated as activity outside your status, even if you go over by only a few hours. Penalties can reach **3 years in prison or 30 million won**, with the risk of visa cancellation and problems on a later D-10 application.",
          "Employers are also penalised for hiring someone without a permit or for exceeding the approved hours. Show your permit to the employer and record the correct hours on the timesheet."
        ]
      }
    ],
    "faq": [
      {
        "q": "Can I work 25 hours with TOPIK 3?",
        "a": "Yes, if you are in the first two years of a bachelor's degree or in an associate programme. Third- and fourth-year students need TOPIK 4."
      },
      {
        "q": "Can I work full-time during summer vacation?",
        "a": "For D-2 students who meet the Korean standard, immigration rules set no hours cap during vacations; you must still work at the approved workplace and job."
      },
      {
        "q": "Is it a problem to work 15 hours at each of two jobs?",
        "a": "Yes, because 30 hours a week exceeds the 25-hour undergraduate limit. Hours are added together across workplaces."
      }
    ]
  },
  "tim-viec-lam-them-han-quoc": {
    "title": "Finding a part-time job in Korea: real channels and the 2026 minimum wage",
    "description": "The three practical channels are Albamon, Daangn Jobs and your school's job board; the 2026 minimum wage is 10,320 won an hour, or 2,156,880 won a month.",
    "sections": [
      {
        "heading": "Which channels have real jobs, and what they pay",
        "paragraphs": [
          "The three most practical channels are **Albamon**, **Daangn Jobs** and your school's job board or employment centre. The minimum wage from **1 January 2026** is **10,320 won an hour**, equivalent to **2,156,880 won a month** based on 209 hours. Wherever you find the job, you still need a part-time work permit before you start."
        ]
      },
      {
        "heading": "Three channels to try first",
        "paragraphs": [
          "Do not overlook **campus jobs**: the library, labs and dormitory reception usually pay legally and work around your class schedule. They also rarely require a high level of Korean."
        ],
        "items": [
          "**Albamon (알바몬)**: plenty of restaurant, cafe and shop work; filter by area and hourly rate",
          "**Daangn Jobs (당근알바)**: neighbourhood jobs, short shifts, urgent hiring; useful when you have just arrived and have no experience",
          "**School boards and the international office**: campus jobs, teaching assistance, translation and events; safer than open ads",
          "**Vietnamese Facebook and KakaoTalk groups**: fast, but many cash-only offers with no contract"
        ]
      },
      {
        "heading": "The 2026 minimum wage and how it is calculated",
        "paragraphs": [
          "The **10,320 won** rate covers every industry, regardless of nationality or contract type. If an employer pays less, you can refuse and report it to the local labour office.",
          "Beyond the hourly rate, someone working at least **15 hours a week** at a workplace with five or more employees may qualify for **주휴수당** (weekly holiday pay). That is paid on top of, not instead of, the hourly wage."
        ],
        "table": {
          "head": [
            "Year",
            "Hourly wage",
            "Monthly wage (209 hours)"
          ],
          "rows": [
            [
              "2026",
              "10,320 won",
              "2,156,880 won"
            ],
            [
              "2027",
              "10,700 won",
              "2,236,300 won"
            ]
          ]
        }
      },
      {
        "heading": "Read job ads to avoid traps",
        "paragraphs": [
          "A good sign is an employer who **asks to see your work permit** before hiring. People who know the law usually do not want to hire undocumented labour, because they are penalised too."
        ],
        "items": [
          "An unusually high monthly figure with no hours listed: ask for total weekly hours immediately",
          "Unpaid trial shifts: not lawful if you actually perform work",
          "Cash pay with no contract: you lose your right to complain and risk being treated as an unauthorised worker",
          "Delivery, construction and manufacturing: mostly banned for international students",
          "A workplace far from where you live: the application may be refused on distance grounds"
        ]
      },
      {
        "heading": "From job ad to first day",
        "paragraphs": [
          "Approval usually takes about **10 days**, so set your start date at least two weeks after you file. Many employers will wait if you explain this from the start."
        ],
        "items": [
          "Call or message, and confirm hours, pay, duties and start date",
          "Ask for the address and owner's name to check distance and the registered industry",
          "Sign the standard employment contract and keep a copy",
          "Take the contract to the international office for confirmation",
          "File on HiKorea or at the immigration office",
          "Start only after you receive approval"
        ]
      }
    ],
    "faq": [
      {
        "q": "Can I find a job without TOPIK?",
        "a": "Yes, but choose roles with little talking such as kitchen help, stocking or cleaning; you are still limited to 10 hours a week if you do not meet the Korean standard."
      },
      {
        "q": "Is 10,320 won before or after tax?",
        "a": "It is the gross rate before tax. Tax and insurance, if applicable, are deducted under the contract and the rules."
      },
      {
        "q": "Can I be paid in cash?",
        "a": "It is possible, but ask for a contract and pay records so you can prove your hours and avoid disputes."
      }
    ]
  },
  "thuc-tap-du-hoc-sinh-han-quoc": {
    "title": "Does an internship in Korea count as part-time work?",
    "description": "Internships under the standard field training semester or required by law need no work permit; internships outside the curriculum still need one and count toward your hours.",
    "sections": [
      {
        "heading": "When an internship is not part-time work",
        "paragraphs": [
          "If the placement is **field training required by law** or part of the Ministry of Education's **standard field training semester (표준현장실습학기제)**, you **do not need a part-time work permit** and it does not count toward the 25-hour cap. A paid internship outside the curriculum still needs a permit like any part-time job."
        ]
      },
      {
        "heading": "Three kinds of internship, three rules",
        "paragraphs": [
          "The line is drawn by **the contract and the credits**, not by the label. At the same company, a school-arranged contract with credits makes it a course; if you apply yourself and are paid by the hour, it is part-time work."
        ],
        "table": {
          "head": [
            "Type",
            "Example",
            "Permit needed?",
            "Counts toward work hours?"
          ],
          "rows": [
            [
              "Required by law or standard field training semester",
              "Credit-bearing graduation placement, school signs with the company",
              "No",
              "No"
            ],
            [
              "Major-related internship during vacation",
              "Placement at a company in your field in summer or winter",
              "Yes",
              "Yes, within the permit"
            ],
            [
              "Part-time job outside the curriculum",
              "Cafe, shop or office work",
              "Yes",
              "Yes"
            ]
          ]
        }
      },
      {
        "heading": "What the standard field training semester is",
        "paragraphs": [
          "It is a **credit-bearing, semester-long** placement organised by the university under Ministry of Education rules. International students take part on the same terms as Korean students and do not need a separate work permit.",
          "The key condition is that **the school must be a party**: a school-company contract, a supervisor, reports and assessment. If you find the company yourself and ask the school to recognise it afterwards, check with the international office whether it can still qualify."
        ]
      },
      {
        "heading": "Paid internships and moving into a full-time job",
        "paragraphs": [
          "A paid internship can still be exempt from the work permit if it sits inside the standard semester. However, **the amount and method of payment must be stated in the internship contract**, not in an hourly employment contract.",
          "If the company wants to keep you after graduation, you cannot keep working on a D-2 visa. You need to change to **D-10** to look for work, or **E-7** if you already have an offer, and you may only start once the new visa is granted.",
          "Vacation internships in a company related to your major have been allowed since **July 2023**, but they still need a work permit and must fall within your remaining period of stay. If the company will not sign an internship contract with the school, apply for a work permit as usual."
        ]
      },
      {
        "heading": "Documents schools usually ask for",
        "paragraphs": [
          "Keep **scanned copies of the contract and timesheets** until the programme ends. When you apply for D-10 or E-7, relevant internship experience is the part employers ask about most."
        ],
        "items": [
          "Internship course registration form approved by your department",
          "School-company internship contract stating dates, duties and supervisor",
          "The company's business registration certificate",
          "Accident or internship insurance required by the school",
          "Weekly reports and a final internship report"
        ]
      }
    ],
    "faq": [
      {
        "q": "Do I need a permit for an unpaid internship?",
        "a": "If it is a required course or a standard field training semester, no. If you arrange it yourself outside the curriculum, you still need a work permit even without pay."
      },
      {
        "q": "Does an internship count toward the 25-hour weekly limit?",
        "a": "A standard semester placement does not. An internship outside the curriculum counts as working hours and must stay within the permitted limit."
      },
      {
        "q": "Can I stay on at the company after the internship?",
        "a": "Not on a D-2 visa. You must change to D-10 or E-7 before your first official working day."
      }
    ]
  },
  "viec-lam-sau-tot-nghiep-d10": {
    "title": "D-10 after graduation: eligibility, duration and the route to E-7",
    "description": "D-10 lets you stay to look for work for 1 year per grant, up to 3 years; you need a degree and a job in the E-1 to E-7 range, then switch to E-7 before you start.",
    "sections": [
      {
        "heading": "What D-10 is and how long it lasts",
        "paragraphs": [
          "D-10 is a **post-graduation job-seeking visa** that lets you stay in Korea to apply for roles in the **E-1 to E-7** categories. Since **29 October 2025**, each grant lasts **1 year** and the total is capped at **3 years**, replacing the previous 6-month grant and 2-year cap."
        ]
      },
      {
        "heading": "D-10 eligibility",
        "paragraphs": [
          "The file usually includes your passport, residence card, degree certificate, transcript, job-search plan and proof of funds. **Apply before your D-2 expires**, ideally one to two months before your expected graduation date."
        ],
        "items": [
          "An associate degree or higher, including a degree awarded by a Korean school",
          "A target job in the E-1 to E-7 range that matches your major",
          "At least 60 out of 190 points, with at least 20 in the basic category, unless exempt",
          "Point exemption: graduated from a Korean school within 3 years with TOPIK 4 or higher",
          "Proof that you can support yourself while job hunting"
        ]
      },
      {
        "heading": "What changed on 29 October 2025",
        "paragraphs": [
          "The change gives you more time to find work without repeated extensions. But **not everyone gets 3 years**: the actual period depends on your points, degree type and immigration history, so read the grant notice carefully."
        ],
        "table": {
          "head": [
            "Item",
            "Before 29 Oct 2025",
            "From 29 Oct 2025"
          ],
          "rows": [
            [
              "Duration per grant",
              "6 months",
              "1 year"
            ],
            [
              "Maximum total stay",
              "2 years",
              "3 years"
            ],
            [
              "Internship at one company",
              "Up to 6 months",
              "Up to 1 year"
            ],
            [
              "Total internship time",
              "Up to 1 year",
              "No cumulative cap"
            ]
          ]
        }
      },
      {
        "heading": "What you may do on D-10",
        "paragraphs": [
          "Once you accept a job, you must **switch to E-7 before your first working day**. Working while on D-10 is treated as unauthorised employment, even if the company has already agreed to hire you."
        ],
        "items": [
          "Apply, attend interviews and job fairs",
          "Do an internship within the period stated on your visa",
          "Take skills courses or prepare for TOPIK",
          "**Not** sign a full employment contract and start work",
          "**Not** open a shop or run a for-profit business"
        ]
      },
      {
        "heading": "Switching to E-7: the practical requirements",
        "paragraphs": [
          "E-7 is an employer-sponsored work visa and requires **a job in your field** and **a sponsoring company**. For E-7-1 you need a relevant bachelor's degree plus at least **1 year of experience**, or a master's degree; graduates of Korean universities may be exempt from the experience requirement in some cases.",
          "The minimum base salary for E-7-1 in **2026** is **31,120,000 won a year**. Only base salary and fixed allowances count; meal money, transport and bonuses do not.",
          "The file includes the employment contract, an apostilled degree, the company's business registration, financial statements and tax returns. Processing takes several weeks, so prepare before your D-10 expires."
        ]
      },
      {
        "heading": "Prepare while you are still studying",
        "paragraphs": [
          "Do not wait until graduation day to prepare. **The earlier you secure D-10, the more time you have for interviews**, and a visa gap is the hardest mistake to fix when job hunting."
        ],
        "items": [
          "Take TOPIK 4 before your final year; it is the most common point exemption",
          "Do an internship in your field so you have experience for your CV",
          "Keep transcripts, internship certificates and a professor's reference letter",
          "Track your D-2 expiry and file for D-10 at least a month before it ends"
        ]
      }
    ],
    "faq": [
      {
        "q": "Can I get D-10 with an associate degree?",
        "a": "Yes. An associate or bachelor's degree from a Korean school meets the education requirement."
      },
      {
        "q": "Can I work part-time on D-10?",
        "a": "D-10 is not a work visa, so you cannot sign a full employment contract. Part-time work is only allowed with separate immigration approval, so ask 1345 first."
      },
      {
        "q": "Can I apply for E-7 after I already have a job offer?",
        "a": "You need the employment contract first, then you and the company apply to change to E-7. You may not start work before E-7 is granted."
      }
    ]
  },
  "doi-visa-e7-sau-tot-nghiep": {
    "title": "Switching to an E-7 Visa After Graduation: Rules, Jobs, Documents",
    "description": "From D-2 or D-10 to E-7 after graduation: you need a job matching an approved occupation code, a salary of at least KRW 31.12 million (2026), and full papers.",
    "sections": [
      {
        "heading": "Short answer: possible, but not automatic",
        "paragraphs": [
          "You can change from D-2 or D-10 to E-7 inside Korea if you have a job offer that matches an approved occupation code, the right degree and a salary of at least **KRW 31.12 million a year** for E-7-1 professional status (1 February–31 December 2026). The visa does not change by itself when you graduate: you must file before your residence card expires."
        ]
      },
      {
        "heading": "E-7 reviews you and your employer",
        "paragraphs": [
          "E-7 is a work visa tied to a **specific occupation code**, not permission to take any job. Immigration looks at both sides: your documents (degree, experience, contract) and the company's standing (business status, taxes, ratio of Korean staff).",
          "The occupation list is grouped into managers, professionals, office workers, service, agriculture and manufacturing skills. **The job description matters more than the job title** — choosing the wrong code is the most common reason an application is returned."
        ],
        "items": [
          "E-7-1 professional: engineers, developers, designers, marketers, translators, researchers.",
          "E-7-2 semi-professional and E-7-3 skilled: specialist chefs, welders, mechanics, repair technicians.",
          "E-7-4 skilled workers: technical staff moving from E-9/E-10, assessed on points."
        ]
      },
      {
        "heading": "Degree requirements: three routes",
        "paragraphs": [
          "In principle you need a degree **in the same field** as the job plus one year of experience, or five years of experience without a degree. Graduates of Korean universities get an important exemption.",
          "A four-year Korean bachelor's degree waives the one-year experience rule and **does not have to match the job field**; a Korean associate degree waives experience only when the job matches your major. That is why many students who changed fields still qualify for E-7."
        ],
        "items": [
          "Master's degree or higher in the field: eligible with no experience.",
          "Bachelor's in the field plus one year of experience after graduation.",
          "Five years of relevant experience, no degree required.",
          "Korean university graduate: one-year experience rule waived, major match waived."
        ]
      },
      {
        "heading": "Minimum salary by E-7 type in 2026",
        "paragraphs": [
          "The Ministry of Justice sets a salary floor for each category (Notice 2025-406). A contract below that figure is refused even when the company and your degree are otherwise fine."
        ],
        "table": {
          "head": [
            "Visa type",
            "Minimum annual salary (2026)"
          ],
          "rows": [
            [
              "E-7-1 Professional",
              "KRW 31.12 million"
            ],
            [
              "E-7-2 Semi-professional",
              "KRW 25.89 million"
            ],
            [
              "E-7-3 General skilled",
              "KRW 25.89 million"
            ],
            [
              "E-7-4 Skilled worker",
              "KRW 26.00 million"
            ]
          ]
        }
      },
      {
        "heading": "Documents and filing order",
        "paragraphs": [
          "File at the immigration office covering your address, **before your residence card expires**. If you are on D-10 with a signed contract, you change status in Korea and do not need to fly home."
        ],
        "items": [
          "Company papers: business registration, corporate registry, tax certificate, list of insured employees.",
          "Personal papers: passport, residence card, degree and transcript (apostilled or legalised where required).",
          "Job papers: employment contract, detailed job description, statement explaining why a foreign hire is needed.",
          "Change-of-status form and the fee in force at the time you file."
        ]
      },
      {
        "heading": "Common reasons applications are refused",
        "paragraphs": [
          "The three most common mistakes: **an occupation code that does not match the duties**, a company with fewer than five Korean employees that mainly serves the domestic market, and a salary below the floor. For occupations covered by domestic-employment protection, foreign staff may make up at most **20%** of Korean employees; advanced-industry sectors may reach 50% with a government recommendation.",
          "One change to watch: the Ministry of Justice has announced an **E-7-M** visa for graduates of Korean technical colleges, aimed at keeping people already educated and settled in Korea. Rules change by year, so confirm with the 1345 hotline or HiKorea before filing."
        ]
      }
    ],
    "faq": [
      {
        "q": "I am on D-10. Can I start work as soon as I sign a contract?",
        "a": "No. You may work only after E-7 is granted or your eligibility is confirmed. Working before the status change violates the Immigration Act and can affect your next extension."
      },
      {
        "q": "Can I get E-7 if my degree is in a different field?",
        "a": "Yes, if you graduated from a four-year Korean university: the major-match and one-year experience rules are waived, provided you can show why the hire is necessary. Associate-degree holders must still work in their major field."
      },
      {
        "q": "Is the KRW 31.12 million figure base pay or does it include allowances?",
        "a": "It is the minimum annual salary that must appear in the contract for visa purposes. Separate base pay, fixed allowances and bonuses clearly in your file, because reviewers may count only fixed components."
      }
    ]
  },
  "diem-f2-7-du-hoc-sinh": {
    "title": "F-2-7 Points for International Students: Score Table and the 80 Mark",
    "description": "F-2-7 needs 80 of 170 points and the right applicant category. See the age, education, Korean and income scores plus the route from D-2 to long-term residence.",
    "sections": [
      {
        "heading": "Short answer: 80 points, but points alone are not enough",
        "paragraphs": [
          "F-2-7 requires **80 of 170 points** on the Ministry of Justice score sheet. Points are only one condition: you must also fit one of five applicant categories, such as the professional route with three years of residence (waived if last year's income was at least KRW 40 million) or the study-talent route for a Korean master's degree."
        ]
      },
      {
        "heading": "The F-2-7 score table in force",
        "paragraphs": [
          "The four core items total 130 points, plus up to 40 bonus points and up to 70 points in deductions. The table below follows Ministry of Justice Notice 2025-408, effective 24 October 2025.",
          "Note that **ages 25–29 score highest (25)**, not the youngest group. After 40, age points fall sharply, so income and education have to carry the total."
        ],
        "table": {
          "head": [
            "Item",
            "Max points",
            "How it is measured"
          ],
          "rows": [
            [
              "Age",
              "25",
              "Date of birth in your passport on the filing date"
            ],
            [
              "Education",
              "25",
              "STEM master's 20, other master's 17"
            ],
            [
              "Korean ability",
              "20",
              "TOPIK 5–6 or KIIP Stage 5 scores 20"
            ],
            [
              "Annual income",
              "60",
              "Tax office income certificate"
            ],
            [
              "Bonus",
              "+40",
              "KIIP 5, top university, Korean degree, volunteering"
            ],
            [
              "Deductions",
              "-70",
              "Immigration violations or criminal penalties"
            ]
          ]
        }
      },
      {
        "heading": "Income is the heaviest item",
        "paragraphs": [
          "Income accounts for 60 of the 130 common points, nearly half the base score. It is measured on the **taxable income certificate** for the latest year, not the salary in your contract, so untaxed allowances do not count."
        ],
        "table": {
          "head": [
            "Annual income",
            "Points"
          ],
          "rows": [
            [
              "KRW 100 million and above",
              "60"
            ],
            [
              "KRW 90–99 million",
              "58"
            ],
            [
              "KRW 80–89 million",
              "56"
            ],
            [
              "KRW 70–79 million",
              "53"
            ],
            [
              "KRW 60–69 million",
              "50"
            ],
            [
              "KRW 50–59 million",
              "45"
            ],
            [
              "KRW 40–49 million",
              "40"
            ],
            [
              "KRW 30–39 million",
              "30"
            ],
            [
              "Minimum wage to under KRW 30 million",
              "10"
            ]
          ]
        }
      },
      {
        "heading": "Bonuses, deductions and deadlines",
        "paragraphs": [
          "The bonus that matters most for students is **KIIP Stage 5: 10 points**, on top of the 20 Korean-ability points, for 30 points linked to Korean in total — more than TOPIK 6 (20 maximum). A Korean master's adds 7 points, a Korean bachelor's 5; a university in the QS top 500 or THE top 200 adds more (20 for a master's, 15 for a bachelor's).",
          "Deductions can wipe out that advantage: an immigration penalty of KRW 3 million or more costs 30 points, a criminal fine of KRW 3 million or more costs 40. Some violations disqualify you outright rather than costing points."
        ]
      },
      {
        "heading": "The route from an international student",
        "paragraphs": [
          "The usual path is D-2 → D-10 → E-7 → F-2-7. With a Korean master's degree, the study-talent category lets you apply within **five years** of graduation, as long as you hold a job in the E-1 to E-7 range.",
          "The three examples below show that the gap between passing and failing is often a few points."
        ],
        "table": {
          "head": [
            "Profile",
            "Age",
            "Education",
            "Korean",
            "Income",
            "Total"
          ],
          "rows": [
            [
              "32, non-STEM bachelor's, TOPIK 4, KRW 45 million",
              "23",
              "15",
              "15",
              "40",
              "93"
            ],
            [
              "29, STEM bachelor's, KIIP 5, KRW 38 million",
              "25",
              "17",
              "20 (+10)",
              "30",
              "102"
            ],
            [
              "26, Korean STEM master's, TOPIK 5, KRW 32 million",
              "25",
              "20 (+7)",
              "20",
              "30",
              "102"
            ]
          ]
        }
      },
      {
        "heading": "Cost and length of stay granted",
        "paragraphs": [
          "Your score sets the residence period: 80–109 points gives one year, 110–119 two years, 120–129 three years, and 130 or more (or income of at least KRW 50 million) five years. The change-of-status fee is **KRW 100,000**, extension KRW 60,000, with a 20% discount online.",
          "F-2-7 is not tied to one employer: you can change jobs without a new sponsor, and time on F-2-7 counts toward the F-5 permanent-residence requirements later."
        ]
      }
    ],
    "faq": [
      {
        "q": "Can a fresh bachelor's graduate apply for F-2-7 right away?",
        "a": "Usually not. The professional route needs three years of lawful residence, or last year's income of at least KRW 40 million to waive it. The faster path is to work on E-7, build one year of income, then score, or take a master's to enter the study-talent category."
      },
      {
        "q": "Is TOPIK mandatory for F-2-7?",
        "a": "No, but without Korean you lose up to 20 core points. If high income still takes you past 80, you can apply with no TOPIK at all."
      },
      {
        "q": "Is the score checked again at extension?",
        "a": "Yes. Immigration recalculates your points at extension and uses the result to set the period granted, so a drop in income can shorten your stay."
      }
    ]
  },
  "luong-khoi-diem-han-quoc": {
    "title": "Starting Salaries in Korea for New Graduates",
    "description": "Starting pay in Korea by industry and company size: the E-7 floor of KRW 31.12 million a year, 30–36 million at SMEs, 45–60 million at large groups (2026).",
    "sections": [
      {
        "heading": "Short answer: KRW 31.12 million floor, KRW 30–60 million in practice",
        "paragraphs": [
          "A foreign graduate on E-7-1 must have a contract of at least **KRW 31.12 million a year** (2026). In practice, small and mid-sized firms pay around KRW 30–36 million, while large groups and the semiconductor and IT sectors pay KRW 45–60 million. The statutory minimum wage is KRW 10,320 an hour, or KRW 2,156,880 a month."
        ]
      },
      {
        "heading": "By company size",
        "paragraphs": [
          "A Korea Enterprises Federation (KEF) survey published in January 2025, using 2023 wage data, shows the gap between large and small employers. These figures are for **Korean new graduates** and serve as a benchmark for foreign hires.",
          "For foreign workers, the E-7 floor is higher than the starting pay at firms with fewer than five staff, so most compliant jobs sit in the KRW 30 million-plus band."
        ],
        "table": {
          "head": [
            "Company size",
            "Average starting salary a year"
          ],
          "rows": [
            [
              "All companies",
              "KRW 36.75 million"
            ],
            [
              "300 or more employees",
              "KRW 50.01 million"
            ],
            [
              "Fewer than 300 employees",
              "KRW 32.38 million"
            ],
            [
              "30–299 employees",
              "KRW 35.95 million"
            ],
            [
              "5–29 employees",
              "KRW 30.70 million"
            ],
            [
              "Fewer than 5 employees",
              "KRW 27.31 million"
            ]
          ]
        }
      },
      {
        "heading": "By industry and type of employer",
        "paragraphs": [
          "Industry gaps mostly follow whether the sector has large conglomerates. Semiconductors and IT lead; car manufacturing and electronics follow; services, hotels and retail tend to sit near the minimum wage.",
          "The table below shows estimated 2026 starting pay at large employers, based on recruitment-market data. These are entry-level figures and exclude performance bonuses."
        ],
        "table": {
          "head": [
            "Company/sector",
            "Starting salary a year"
          ],
          "rows": [
            [
              "SK Hynix (semiconductors)",
              "KRW 60–65 million"
            ],
            [
              "Samsung Electronics DS (semiconductors)",
              "KRW 55–62 million"
            ],
            [
              "Naver, Kakao (IT)",
              "KRW 50–60 million"
            ],
            [
              "Hyundai Motor (cars)",
              "KRW 48–55 million"
            ],
            [
              "LG Electronics (electronics)",
              "KRW 45–52 million"
            ]
          ]
        }
      },
      {
        "heading": "Why the same degree earns different pay",
        "paragraphs": [
          "Four factors decide: **company size**, the E-7 occupation code (some occupations have their own floor), whether the sector is prioritised, and Korean ability. For the same marketing role, a TOPIK 5 holder is usually paid more than an English-only speaker at a domestic firm.",
          "One factor is rarely mentioned: hiring cost and visa processing time lead many small firms to pay less but offer flexible hours or housing support. Compare the whole package, not just base pay."
        ]
      },
      {
        "heading": "How to read a Korean salary offer",
        "paragraphs": [
          "Salaries in Korea are usually quoted **gross**, before tax and insurance. Take-home pay is lower, and the gap grows with income. When comparing two offers, put both on the same basis.",
          "Three questions for the recruiter: what is the base salary, which allowances are fixed, and how are the New Year and performance bonuses calculated. For E-7, base pay also decides your extension and your F-2-7 score later (the waiver threshold is KRW 40 million)."
        ],
        "items": [
          "Check that annual pay meets the E-7 floor for your exact visa type.",
          "Ask whether meal and transport allowances are taxable.",
          "Confirm whether bonuses count toward the income used for visa review.",
          "Compare take-home pay after insurance and tax, not gross."
        ]
      }
    ],
    "faq": [
      {
        "q": "Can a foreign graduate be paid below the E-7 floor?",
        "a": "Not on E-7-1. A contract under KRW 31.12 million a year will not be approved. Lower floors apply to E-7-2 and E-7-3 (KRW 25.89 million) and E-7-4 (KRW 26 million)."
      },
      {
        "q": "Is KRW 30 million a year enough to live in Seoul?",
        "a": "It covers a frugal life: about KRW 2.5 million a month before tax, and less after insurance and tax. If you rent privately, budget for the deposit and maintenance fee, which rarely appear in salary advertising."
      },
      {
        "q": "Does a master's degree raise starting pay?",
        "a": "No rule obliges a company to pay more for a master's. The advantage lies in specialist roles, E-7 eligibility and F-2-7 points, not an automatic pay scale."
      }
    ]
  },
  "cong-ty-han-tuyen-nguoi-nuoc-ngoai": {
    "title": "How Korean Companies Hire Foreigners: Channels, Korean Skills, Traps",
    "description": "Korean firms hire foreigners through K-Work, Work24, job fairs and referrals. What TOPIK level matters, how occupation codes work and why the 20% cap applies.",
    "sections": [
      {
        "heading": "Short answer: four channels, one legal condition",
        "paragraphs": [
          "Korean companies hire foreign staff mainly through **K-Work, the Work24 portal, university job fairs and internal referrals**. A Korean certificate is not required by law, but TOPIK 3–5 is the practical bar. For occupations covered by domestic-employment protection, foreign staff may fill at most 20% of Korean employees."
        ]
      },
      {
        "heading": "Which companies actually need people",
        "paragraphs": [
          "A September 2025 survey by the Korea Federation of SMEs (KBIZ) of 503 firms that hired foreign workers found that **93.8% already employ foreign staff**, 98.2% plan to keep or raise that number, and 55.5% expect to hire more within three years.",
          "The opportunity is therefore not mainly at conglomerates but at mid-sized manufacturers, food processing and service firms in the provinces. The trade-off is usually lower pay and less stability."
        ]
      },
      {
        "heading": "Four channels that work",
        "paragraphs": [
          "Use at least two in parallel: one official channel so your record is verifiable, and one direct channel to speed up responses."
        ],
        "table": {
          "head": [
            "Channel",
            "Best for",
            "Note"
          ],
          "rows": [
            [
              "K-Work (Ministry of SMEs and Startups)",
              "International students seeking work in Korea",
              "Dedicated student portal, many SME listings"
            ],
            [
              "Work24 (고용24)",
              "Full-time roles with visa checks",
              "Listings state TOPIK and visa requirements"
            ],
            [
              "International student job fairs",
              "Final-year students and recent graduates",
              "Seasonal events in Seoul, Busan and provincial cities"
            ],
            [
              "Referrals, professors, alumni",
              "Any role",
              "Highest success rate but takes time to build"
            ]
          ]
        }
      },
      {
        "heading": "Korean ability: how much is enough",
        "paragraphs": [
          "No law requires TOPIK for E-7. Employers, however, need you to work with Korean colleagues, so **TOPIK 3 is the minimum in manufacturing**, and TOPIK 4–5 for office, sales and customer-facing roles.",
          "If you plan to stay long term, KIIP Stage 5 is the better investment: it covers workplace communication, gives 20 Korean-ability points and 10 bonus points for F-2-7. At IT firms or companies with international clients, good English can offset some Korean, but rarely all of it."
        ]
      },
      {
        "heading": "Legal traps when accepting a job",
        "paragraphs": [
          "Three ways to lose money and your visa: working before E-7 is granted, joining a company that cannot sponsor you, and changing jobs without permission. The contract must match the approved occupation code; moving to different duties can be treated as activity outside your status.",
          "Companies with fewer than five Korean employees that mainly serve the domestic market face restrictions on E-7 hiring. The company must also have no unpaid taxes and no ban on inviting foreign workers."
        ]
      },
      {
        "heading": "How to get more interview calls",
        "paragraphs": [
          "Foreign applicants are often filtered out by software for missing information, not for lack of ability. Write your CV in Korean, state your visa type and expiry date, and describe experience with the same verbs as the job posting."
        ],
        "items": [
          "Put your current visa, work rights and remaining validity at the top of the CV.",
          "Give two or three measurable results instead of a list of duties.",
          "Name your university, major and TOPIK/KIIP level — Korean recruiters filter on these.",
          "Prepare a short explanation of the occupation code to send at the interview stage."
        ]
      }
    ],
    "faq": [
      {
        "q": "Can I get a Korean company job without TOPIK?",
        "a": "Yes, mainly at IT firms, startups or companies with international clients where English is the working language. The range of roles is narrower and pay is usually lower than for candidates with TOPIK 4 or above."
      },
      {
        "q": "Can a small company sponsor an E-7 visa?",
        "a": "Yes, but it is restricted if the firm has fewer than five Korean employees and mainly serves the domestic market. It must also have no unpaid taxes and no ban on hiring foreign workers."
      },
      {
        "q": "I am on D-10. Can I start work and apply for the visa afterwards?",
        "a": "No. E-7 must be granted before you start. Working first can lead to a fine and affect your next application."
      }
    ]
  },
  "hoc-thac-si-o-han-quoc": {
    "title": "Should You Do a Master's in Korea After Your Bachelor's?",
    "description": "A master's in Korea: two years, KRW 8–30 million in tuition if self-funded, or GKS covering tuition plus KRW 1 million a month. Is it worth it, and which visa?",
    "sections": [
      {
        "heading": "Short answer: worth it if you plan to stay",
        "paragraphs": [
          "A Korean master's is worth it if you want to **stay and work long term**: you qualify for the F-2-7 study-talent category, education points rise from 17 to 20, you gain 7 points for a Korean degree, and the E-7 major-match rule is waived. If you want to start work now, two years is expensive compared with D-10 and then E-7."
        ]
      },
      {
        "heading": "The real cost of two years",
        "paragraphs": [
          "Korean graduate tuition is charged per semester, and a master's usually runs four semesters. The table shows **one semester** of tuition at general graduate schools in 2025, from published university data.",
          "The gap between national and private universities is large: for the same engineering field, a national university may charge KRW 3 million a semester while a top private university charges over KRW 7 million."
        ],
        "table": {
          "head": [
            "Type of university",
            "Tuition per semester",
            "Total for 4 semesters"
          ],
          "rows": [
            [
              "National, humanities/social",
              "KRW 2.0–2.7 million",
              "KRW 8–11 million"
            ],
            [
              "National, engineering",
              "KRW 2.6–3.5 million",
              "KRW 10–14 million"
            ],
            [
              "Private, humanities/social",
              "KRW 4.0–5.6 million",
              "KRW 16–22 million"
            ],
            [
              "Private, engineering",
              "KRW 5.2–7.4 million",
              "KRW 21–30 million"
            ]
          ]
        }
      },
      {
        "heading": "Length and structure",
        "paragraphs": [
          "A Korean master's is usually **two years, four semesters**, combining coursework and a thesis. Some professional or industry-linked programmes finish in 18 months, but that is not the norm.",
          "Without TOPIK 4 you will need another six months to a year of Korean study before the programme starts. In total, from day one to graduation can be 2.5–3 years — time with no full-time income."
        ]
      },
      {
        "heading": "The GKS-G scholarship: close to a full ride",
        "paragraphs": [
          "The Global Korea Scholarship, run by NIIED, is the most realistic way to study without paying tuition. Under the 2026 guidelines it covers **full tuition up to KRW 5 million a semester**, a **KRW 1 million monthly stipend**, round-trip airfare, KRW 20,000 a month in insurance and one year of Korean language training.",
          "Graduate scholars also receive a research allowance of KRW 210,000 a month (humanities) or KRW 240,000 (sciences), plus KRW 500,000–800,000 toward thesis printing. Basic conditions: under 40, no Korean citizenship, and a GPA of at least 2.64/4.0, 80%, or top 20% of the class."
        ]
      },
      {
        "heading": "The real value: visa, points, pay",
        "paragraphs": [
          "The clearest value is the visa path. The study-talent category lets a Korean master's graduate apply for F-2-7 within **five years** of graduation, provided they hold a job in the E-1 to E-7 range. On points, a STEM master's earns 20 for education (a bachelor's earns 17), plus 7 for a Korean degree; a university in the QS top 500 or THE top 200 adds 20.",
          "On pay, no rule requires companies to pay master's holders more. The advantage is in specialist and R&D roles and in promotion prospects, not an automatic salary scale."
        ]
      },
      {
        "heading": "When to do it and when not to",
        "paragraphs": [
          "Do it if you have a GKS scholarship or a lab stipend, want to work in R&D, or need a stable route to stay in Korea without depending on one sponsoring employer.",
          "Skip it if you already have a good E-7 job, only want a pay rise now, or would borrow money for private tuition with no plan to stay. In that case, a year of work brings income and F-2-7 points faster."
        ]
      }
    ],
    "faq": [
      {
        "q": "Do I need Korean to do a master's in Korea?",
        "a": "No. Many programmes are taught entirely in English, especially in engineering and science. Korean still matters for daily life, internships and job hunting after graduation."
      },
      {
        "q": "Can I stay and work after finishing?",
        "a": "Yes. You can switch to D-10 to job hunt, or apply for E-7 once you have a contract. With a Korean master's and an E-1 to E-7 job within five years, you fall under the F-2-7 study-talent category."
      },
      {
        "q": "Does GKS require work experience?",
        "a": "No. The main conditions are a bachelor's degree, being under 40, meeting the minimum GPA and holding no Korean citizenship. Work experience helps in selection but is not mandatory."
      }
    ]
  },
  "chi-phi-sinh-hoat-seoul-va-tinh": {
    "title": "Cost of living in Seoul vs provincial Korea: how big is the gap?",
    "description": "Seoul costs about 250,000 won more per month than Daejeon for the same lifestyle, almost all of it rent. Rent, food and transport prices as of December 2026.",
    "sections": [
      {
        "heading": "How much more expensive is Seoul?",
        "paragraphs": [
          "Seoul is dearer than the provinces mainly because of **rent**, not meals or subway fares. Numbeo's December 2026 data puts a central Seoul one-bedroom at 1,281,250 won a month, against 500,000 won in Daejeon. A subway ride differs by 50 won and a cheap meal by 1,500 won, so the same lifestyle costs **250,000–300,000 won more a month**."
        ]
      },
      {
        "heading": "Rent and everyday prices",
        "paragraphs": [
          "The figures below are average user-reported prices on Numbeo, updated December 2026. They cover whole apartments rather than student rooms, which makes them higher than what most students pay, but they are consistent enough to compare the two cities.",
          "A figure closer to student reality: a Dabang survey published in August 2026 found that 33 m² rooms near ten major Seoul universities rent for **625,000 won**, plus an **84,000 won** maintenance fee, or 709,000 won a month, based on a 10 million won deposit."
        ],
        "table": {
          "head": [
            "Item",
            "Seoul",
            "Daejeon"
          ],
          "rows": [
            [
              "One-bedroom, city centre (won/month)",
              "1,281,250",
              "500,000"
            ],
            [
              "Cheap meal at a restaurant",
              "12,000",
              "10,500"
            ],
            [
              "Single subway ride",
              "1,550",
              "1,500"
            ],
            [
              "Electricity, water, waste for 85 m²",
              "258,032",
              "240,000"
            ],
            [
              "Taxi base fare",
              "4,800",
              "4,650"
            ]
          ]
        }
      },
      {
        "heading": "The deposit is the real barrier",
        "paragraphs": [
          "Renting in Korea is not just a monthly payment. You pay a deposit up front, and the Dabang survey prices rooms on a **10 million won** deposit; full apartments require far more. The deposit is returned when the contract ends, but you need the cash on day one.",
          "If your starting budget is tight, a university dormitory is the way to avoid that deposit. In exchange you accept curfews and usually share a room with two to four people."
        ]
      },
      {
        "heading": "Food and transport barely differ",
        "paragraphs": [
          "A cheap meal costs 12,000 won in Seoul, 10,500 won in Daejeon and 10,000 won in Busan. If you cook, the gap disappears because grocery prices are broadly the same nationwide.",
          "Transport: a subway ride is 1,550 won in Seoul and 1,500 won in Daejeon. At 44 rides a month you spend 68,200 won in Seoul and 66,000 won in Daejeon. A 2,200 won difference is no reason to choose a city."
        ]
      },
      {
        "heading": "A realistic monthly budget",
        "paragraphs": [
          "The table below is HaechiVN's estimate from the prices cited above: a rented room, breakfast and dinner cooked at home, lunch at the university cafeteria, and two subway rides a day for 22 days.",
          "A more comfortable month — eating out twice a day and renting a better room — lands around **1.6 million won** in Seoul and **1.2 million won** in Daejeon."
        ],
        "table": {
          "head": [
            "Item",
            "Seoul",
            "Daejeon"
          ],
          "rows": [
            [
              "Housing (rented room)",
              "709,000",
              "500,000"
            ],
            [
              "Food",
              "300,000",
              "270,000"
            ],
            [
              "Transport (44 rides)",
              "68,200",
              "66,000"
            ],
            [
              "Electricity, water, internet",
              "120,000",
              "110,000"
            ],
            [
              "Total",
              "1,197,200",
              "946,000"
            ]
          ]
        }
      },
      {
        "heading": "So where should you study?",
        "paragraphs": [
          "If scholarships and programmes are equal, studying outside Seoul saves roughly **3 million won a year** in rent. That is close to one semester of tuition at a public university.",
          "In return, Seoul offers more part-time jobs, more recruitment events and a denser Vietnamese community. Count the extra income, not only the extra cost.",
          "A common path: spend year one in a provincial city to settle in, then move to Seoul in year three if your programme offers exchanges or internships there."
        ]
      }
    ],
    "faq": [
      {
        "q": "How much does a month in Seoul cost?",
        "a": "About 1.2 million won on a tight budget: 709,000 won for a room, 300,000 won for food, 68,200 won for transport and 120,000 won for utilities and internet. A comfortable month runs about 1.6 million won."
      },
      {
        "q": "Is provincial Korea really cheaper?",
        "a": "Yes, mostly because of rent: 500,000 won for a one-bedroom in Daejeon versus 1,281,250 won in central Seoul. Food and transport are almost identical."
      },
      {
        "q": "Should I live in a dormitory?",
        "a": "Yes, if you have just arrived and do not have a 10 million won deposit. Dorms usually include utilities and need no deposit, but they set curfews and often require sharing."
      }
    ]
  },
  "an-uong-tiet-kiem-han-quoc": {
    "title": "Eating cheaply in Korea: is 200,000 won a month enough?",
    "description": "International students spend 200,000–300,000 won a month on food when they cook. Grocery prices, cafeterias, convenience-store lunches and three budget tiers.",
    "sections": [
      {
        "heading": "What does a month of food cost?",
        "paragraphs": [
          "According to Study in Korea (NIIED), international students spend **200,000–300,000 won a month** on food, and a university cafeteria meal costs 5,000–15,000 won. That figure only holds if you cook most meals: eating out twice a day at 12,000 won a meal already reaches 720,000 won a month."
        ]
      },
      {
        "heading": "What groceries actually cost",
        "paragraphs": [
          "These are Seoul averages from Numbeo, updated December 2026. In provincial cities vegetables and meat are slightly cheaper, while imported goods cost about the same.",
          "A kilogram of chicken breast at 15,195 won covers five to six meals. A kilogram of rice at 5,608 won makes about ten bowls. Those two items keep a meal around 3,000 won."
        ],
        "table": {
          "head": [
            "Item",
            "Price (won)"
          ],
          "rows": [
            [
              "White rice, 1 kg",
              "5,608"
            ],
            [
              "Eggs, 12",
              "4,895"
            ],
            [
              "Chicken breast, 1 kg",
              "15,195"
            ],
            [
              "Beef, 1 kg",
              "45,467"
            ],
            [
              "Milk, 1 litre",
              "2,858"
            ],
            [
              "White bread, 500 g",
              "4,170"
            ],
            [
              "Onions, 1 kg",
              "3,239"
            ],
            [
              "Potatoes, 1 kg",
              "4,516"
            ],
            [
              "Bananas, 1 kg",
              "3,937"
            ],
            [
              "Tomatoes, 1 kg",
              "6,714"
            ]
          ]
        }
      },
      {
        "heading": "Four ways to eat, four price points",
        "paragraphs": [
          "The table converts to a 30-day month using the prices above: a home-cooked meal at 2,000–3,500 won, a cafeteria meal at 5,000–15,000 won, a convenience-store lunch box at 4,300 won and a cheap restaurant meal at 12,000 won.",
          "The notable point: three convenience-store meals a day are cheaper than eating out but dearer than cooking, and short on vegetables. The campus cafeteria is convenient, not cheap."
        ],
        "table": {
          "head": [
            "Way of eating",
            "Per day",
            "Per month"
          ],
          "rows": [
            [
              "Home-cooked, all three meals",
              "6,000–10,500",
              "180,000–315,000"
            ],
            [
              "Two home-cooked + one cafeteria",
              "9,000–22,000",
              "270,000–660,000"
            ],
            [
              "Three convenience-store meals",
              "7,600",
              "228,000"
            ],
            [
              "Three restaurant meals",
              "36,000",
              "1,080,000"
            ]
          ]
        }
      },
      {
        "heading": "What can you cook in a dorm?",
        "paragraphs": [
          "Many dormitories ban gas stoves but allow induction hobs, rice cookers and microwaves in shared kitchens. Ask the dorm office for the list of permitted appliances before buying anything — a pot carried from Vietnam that turns out to be banned is just extra luggage.",
          "The minimum kit is a small rice cooker, one frying pan, one pot, a cutting board, a knife and lunch boxes, bought at Daiso or a wholesale market. Cook two meals a day and the kit pays for itself within a few weeks."
        ]
      },
      {
        "heading": "Three budget tiers",
        "paragraphs": [
          "**Frugal — about 250,000 won:** cook almost everything, buy meat and vegetables at the market, use the cafeteria when the cheap menu is on.",
          "**Moderate — about 350,000 won:** cook two meals, eat out two or three times a week, one or two coffees.",
          "**Comfortable — about 500,000 won:** one restaurant meal a day without checking prices. Still well below the 720,000 won of eating out all day."
        ]
      },
      {
        "heading": "Five ways to cut the food bill",
        "paragraphs": [
          "None of these requires buying anything extra; they only change how you shop and cook."
        ],
        "items": [
          "**The 1,000 won breakfast:** since 2026, around 200 universities offer students breakfast for 1,000 won, with the government and the university covering the rest.",
          "**Convenience-store happy hour:** 1+1 and 2+1 deals usually cover milk, noodles and snacks, and near-expiry items are heavily discounted in the evening.",
          "**Buy by the kilogram at the market:** meat, vegetables and eggs cost less than at supermarkets, but go in the morning because markets close in the early afternoon.",
          "**Cook once, eat twice:** make rice and meat for two or three portions, refrigerate and reheat the next day.",
          "**Do not skip meals to save:** medicine and lost study time cost more than the money you save."
        ]
      }
    ],
    "faq": [
      {
        "q": "Is 200,000 won a month enough for food?",
        "a": "Enough if you cook almost everything and buy ingredients at a market. That works out to about 6,700 won a day, or two to three home-cooked meals."
      },
      {
        "q": "Is the campus cafeteria cheaper than cooking?",
        "a": "Not really. A cafeteria meal costs 5,000–15,000 won, while a home-cooked meal costs about 2,000–3,500 won. The cafeteria is more convenient, not cheaper."
      },
      {
        "q": "Should I eat at convenience stores every day?",
        "a": "Only when you are busy. Three convenience-store meals cost about 7,600 won a day, less than eating out but short on vegetables and usually high in salt."
      }
    ]
  },
  "the-tmoney-giao-thong-han-quoc": {
    "title": "T-money and transport prices in Korea 2026: subway, taxi, saving tips",
    "description": "A T-money card costs 3,000 won, a subway ride 1,550 won since 28 June 2025, and a taxi starts at 4,800 won. Fares and money-saving tips for students in Korea.",
    "sections": [
      {
        "heading": "What does getting around cost?",
        "paragraphs": [
          "A blank T-money card costs about **3,000 won**, a single subway ride **1,550 won** (since 28 June 2025) and a city bus ride 1,500 won. Two rides a day for 22 days comes to 68,200 won a month — roughly 1.3 million dong. These are capital-area fares, applied in Seoul, Gyeonggi, Incheon and on Korail lines."
        ]
      },
      {
        "heading": "Fare table",
        "paragraphs": [
          "The prices below are Seoul list prices as of December 2026. The monthly pass figure comes from Numbeo; the rest follow city and operator notices."
        ],
        "table": {
          "head": [
            "Type",
            "Price (won)"
          ],
          "rows": [
            [
              "Blank T-money card",
              "3,000"
            ],
            [
              "Subway, card fare",
              "1,550"
            ],
            [
              "Subway, paper ticket",
              "1,650"
            ],
            [
              "City bus",
              "1,500"
            ],
            [
              "Village bus",
              "1,200"
            ],
            [
              "Monthly pass (reference)",
              "63,500"
            ],
            [
              "Taxi base fare (first 1.6 km)",
              "4,800"
            ],
            [
              "Taxi, each additional km",
              "800"
            ]
          ]
        }
      },
      {
        "heading": "Buying, topping up and refunding",
        "paragraphs": [
          "Buy one at a convenience store (GS25, CU, 7-Eleven, Emart24) or from a ticket machine in a station. Top up with cash at the counter or a machine, in multiples of 1,000 won.",
          "The card works nationwide and does not expire. You can refund the remaining balance before leaving the country, and keeping the card is fine too because it still works on your next trip."
        ]
      },
      {
        "heading": "Three mistakes that cost you money",
        "paragraphs": [
          "Most extra charges come from how you travel, not from the fare itself. These three are the most common among new students."
        ],
        "items": [
          "**Not tapping out:** the system does not know where you exited, so your next tap is charged as a new journey and you lose the transfer discount.",
          "**Buying a paper ticket:** 100 won more per ride and no free transfer.",
          "**Riding beyond 10 km:** the base fare covers the first 10 km, with 100 won added for each further segment."
        ]
      },
      {
        "heading": "Taxis and ride-hailing apps",
        "paragraphs": [
          "A Seoul taxi starts at **4,800 won** for the first 1.6 km, then about **800 won** per kilometre, with a night surcharge from 22:00 to 04:00. Travelling alone, a taxi costs several times a subway fare, so use one for groups or genuine urgency.",
          "The common app is **Kakao T**, alongside UT and TABA. Kakao T hails both regular and branded taxis; with branded taxis the fare is shown before you confirm."
        ]
      },
      {
        "heading": "How to spend less on transport",
        "paragraphs": [
          "**K-패스:** refunds 20% for riders aged 35 and over, 30% for ages 19–34 and 53.3% for low-income households, provided you take at least 15 trips a month. The refund arrives the following month.",
          "**Walking and public bikes:** Ttareungyi has stations across Seoul, and trips under 2 km are often faster by bike because you skip the platforms.",
          "**Avoid taxis after 22:00:** the night surcharge is added to the base fare, so even a short ride costs noticeably more than in daytime."
        ]
      }
    ],
    "faq": [
      {
        "q": "How much is a T-money card?",
        "a": "About 3,000 won for a blank card, not including credit. Character or limited-edition cards cost more."
      },
      {
        "q": "How much does a month of subway travel cost?",
        "a": "Two rides a day for 22 days is 68,200 won. If you buy a monthly pass, Numbeo lists a reference price of 63,500 won."
      },
      {
        "q": "Are Seoul taxis expensive?",
        "a": "The base fare is 4,800 won for 1.6 km, then about 800 won per kilometre, plus a 22:00–04:00 surcharge. Alone, a taxi costs several times a subway fare."
      }
    ]
  },
  "gui-tien-ve-viet-nam-tu-han": {
    "title": "Sending money from Korea to Vietnam: fees, rates and legal limits",
    "description": "KB Quick Send charges a flat 5,000 won, the reference rate is 1 won = 19.34 dong, and foreigners without income proof are capped at USD 50,000 a year.",
    "sections": [
      {
        "heading": "How do you send money home?",
        "paragraphs": [
          "There are two common routes: a Korean bank transfer, or an international money-transfer service. For a few hundred thousand won at a time, **KB Quick Send** is the cheapest option inside the banking system: a flat **5,000 won** fee, arrival the same or next business day, and coverage of Vietnam.",
          "The reference rate on 8 December 2026 was **1 won = 19.34 dong** according to Wise. Rates move constantly, so check again just before you send rather than trusting the figure in this article."
        ]
      },
      {
        "heading": "Comparing fees",
        "paragraphs": [
          "The table uses KB's fee schedule published in January 2026. A standard transfer charges a tiered fee plus a fixed cable charge, so one large transfer is much cheaper than several small ones.",
          "Money-transfer services do not publish a single fee because it depends on the amount and the rate at the time. Compare what the recipient actually receives, not the headline fee."
        ],
        "table": {
          "head": [
            "Channel",
            "Fee",
            "Speed"
          ],
          "rows": [
            [
              "KB Quick Send",
              "5,000 won",
              "Same day – 1 business day"
            ],
            [
              "KB standard transfer, under USD 500",
              "5,000 + 8,000 = 13,000 won",
              "1–3 days"
            ],
            [
              "KB standard transfer, over USD 10,000",
              "25,000 + 8,000 = 33,000 won",
              "1–3 days"
            ],
            [
              "International transfer service",
              "Own schedule + rate margin",
              "Minutes – 1 day"
            ]
          ]
        }
      },
      {
        "heading": "The legal limits you need to know",
        "paragraphs": [
          "For a foreign resident in Korea without income documents, the cap is **USD 50,000 a year**. That limit includes money sent abroad, deposits into your own foreign-currency account and spending on cards overseas.",
          "With documents — an employment contract, payslips, a scholarship certificate — you can send up to the amount you can prove, with no USD 50,000 ceiling. Korean nationals without documents may send USD 100,000 a year.",
          "Never split transfers to get around the cap. Regulators treat that as structuring and prosecute it; there are cases of people charged for breaking payments into thousands of small transfers."
        ]
      },
      {
        "heading": "The hidden cost is the exchange rate",
        "paragraphs": [
          "Banks do not usually call the rate margin a fee, but it is the largest cost. On 1,000,000 won, a 1% margin is 10,000 won — twice the KB Quick Send fee.",
          "The receiving bank in Vietnam may deduct another charge. Ask whether inbound remittances are free, and use a branch that handles remittances rather than a plain account."
        ]
      },
      {
        "heading": "Sending while you are still studying",
        "paragraphs": [
          "Scholarships and part-time wages are the two legitimate sources. Keep your employment contract, payslips and scholarship certificate — the bank may ask once the amount grows.",
          "If your parents send money to you and you send it back, explain the source when you transact. Repeated back-and-forth with the same person tends to trigger longer checks."
        ]
      },
      {
        "heading": "Checklist before you hit send",
        "paragraphs": [
          "These five steps take a few minutes and typically save hundreds of thousands of won a year."
        ],
        "items": [
          "**Compare the bank rate with the mid-market rate:** if the gap exceeds 1.5%, look elsewhere.",
          "**Combine small transfers into one:** the fee is fixed, so three transfers cost three times as much.",
          "**Check the recipient's name and account number:** one wrong character means a correction fee or lost money.",
          "**Keep the receipt and transaction number** until the recipient confirms the money arrived.",
          "**Avoid sending just before a weekend or Korean holiday:** the transfer may sit until Monday."
        ]
      }
    ],
    "faq": [
      {
        "q": "How much does it cost to send 1 million won to Vietnam?",
        "a": "With KB Quick Send the fee is 5,000 won. The recipient gets about 19.3 million dong at 1 won = 19.34 dong, minus any fee charged by the Vietnamese bank."
      },
      {
        "q": "How much can a foreigner send?",
        "a": "USD 50,000 a year without income documents; with documents, up to the income you can prove. Splitting transfers to bypass the cap is not allowed."
      },
      {
        "q": "Should I use a transfer service instead of a bank?",
        "a": "Compare both the fee and the rate. For small amounts the flat 5,000 won KB Quick Send fee is hard to beat; for large amounts the rate margin matters more than the fee."
      }
    ]
  },
  "vay-hoac-tra-gop-hoc-phi-du-hoc-han": {
    "title": "Loans and tuition instalments for studying in Korea: what is real?",
    "description": "Korean banks rarely lend to international students: most use 2–4 tuition instalments, a Gwangju Bank loan up to 3 million won, or a BIDV loan at 7–13%.",
    "sections": [
      {
        "heading": "Can you borrow for tuition in Korea?",
        "paragraphs": [
          "Yes, but with far fewer options than you would expect. Korean banks rarely lend tuition money to international students because you have no credit history and no stable income. Three routes genuinely exist: **instalments through your university**, **a small student loan**, and **a loan from a Vietnamese bank**.",
          "University instalments are the most common route and carry no interest. The other two require paperwork and carry their own risks, so read the terms before signing."
        ]
      },
      {
        "heading": "Paying tuition in instalments",
        "paragraphs": [
          "Many universities split tuition into **two to four instalments** per semester, with online registration before a deadline. Jeonbuk National University (JBNU), for example, opens registration in February for the first semester and lets students choose two or four payments.",
          "Not every university allows international students to use the scheme. Some state plainly in the notice that foreign students are excluded, so read your own university's notice rather than relying on another school's experience.",
          "The risk: miss one instalment and the right is cancelled, with the remaining balance due immediately; staying overdue can lead to being deregistered for non-payment."
        ]
      },
      {
        "heading": "Borrowing from a Korean bank",
        "paragraphs": [
          "Products designed for international students are rare. **Gwangju Bank's TOGETHER student credit loan** was the first of its kind: **1–3 million won**, a minimum term of three months, open to students from 12 countries including Vietnam.",
          "That covers part of a semester's tuition or a few months of living costs, not a full year. In exchange the paperwork is simple, the application runs through the bank's app and no collateral is required."
        ],
        "table": {
          "head": [
            "Route",
            "Limit",
            "Term / rate",
            "Main condition"
          ],
          "rows": [
            [
              "University instalments",
              "Full tuition for that semester",
              "2–4 payments, no interest",
              "Register on time; some universities exclude foreign students"
            ],
            [
              "Gwangju Bank TOGETHER",
              "1–3 million won",
              "Minimum 3 months",
              "Students from 12 countries enrolled in a Korean university"
            ],
            [
              "Study loan in Vietnam (BIDV)",
              "Up to 100% of costs",
              "Up to 10 years, 7–13% a year",
              "Collateral required"
            ]
          ]
        }
      },
      {
        "heading": "Borrowing from Vietnam",
        "paragraphs": [
          "Vietnamese banks lend up to **100% of total study costs** for up to **10 years**, at a reference rate of **7–13% a year** according to BIDV's 2026 publication. Collateral such as land, property or a savings book is mandatory.",
          "The loan is denominated in dong and your parents repay in dong. If the won weakens, the money you send home converts into fewer dong while the debt stays in dong — an exchange-rate risk that is easy to overlook."
        ]
      },
      {
        "heading": "Risks to understand before signing",
        "paragraphs": [
          "No loan is cheaper than a scholarship. Before borrowing, apply for university waivers and scholarship funds, because that money is never repaid."
        ],
        "items": [
          "**Losing the instalment plan mid-semester:** one late payment makes the entire balance due at once.",
          "**Visa renewal:** a D-2 extension needs a certificate showing tuition is paid; an unfinished instalment plan means no certificate.",
          "**Floating rates:** Vietnamese study loans are usually fixed for the first year, then priced off deposit rates plus a margin.",
          "**Payday loans and document services:** rates are extreme, and forged papers are a crime that can also cost you a visa.",
          "**No credit history:** a small Korean loan repaid on time builds the record you need for later borrowing."
        ]
      },
      {
        "heading": "Which route should you choose?",
        "paragraphs": [
          "The practical order: scholarships and university waivers first, then instalments, then borrowing. Each step reduces the amount that accrues interest.",
          "If you must borrow, a collateral-backed loan in Vietnam is usually cheaper than Korean consumer credit, but borrow only for tuition, not for living costs.",
          "Before signing, calculate the total repayment rather than the first-year rate. A 7% loan repaid in equal instalments over 10 years costs nearly 40% of the original principal in interest."
        ]
      }
    ],
    "faq": [
      {
        "q": "Can international students borrow tuition in Korea?",
        "a": "Yes, but narrowly. The best-known option is Gwangju Bank's TOGETHER loan, up to 3 million won. Most tuition still comes from family savings or a loan taken in Vietnam."
      },
      {
        "q": "Do tuition instalments charge interest?",
        "a": "No, universities do not add interest. But you must register on time and never miss a payment, or the remaining balance falls due immediately."
      },
      {
        "q": "What does a BIDV study loan require?",
        "a": "Collateral such as property or a savings book, admission documents and proof of costs. The limit is up to 100% of costs, the term up to 10 years, and the reference rate 7–13% a year."
      }
    ]
  },
  "kham-benh-o-han-quoc-du-hoc-sinh": {
    "title": "Seeing a Doctor in Korea: Clinic or Hospital, Booking and Costs",
    "description": "Seeing a doctor in Korea: minor illness at a 의원 with no appointment, big hospitals need a referral. Copays of 30–60% and Korean phrases you need before you go.",
    "sections": [
      {
        "heading": "Where should you go first when you feel unwell?",
        "paragraphs": [
          "For everyday problems like a cold, sore throat or stomach ache, go to a **의원** (private clinic) near you. These clinics are quick, usually take walk-ins, and you pay only about 30% of the bill. Save larger hospitals for serious cases or tests that need specialist equipment."
        ]
      },
      {
        "heading": "How do 의원, 병원 and large hospitals differ?",
        "paragraphs": [
          "**의원** is a clinic with one or a few departments, mostly outpatient. **병원** has inpatient beds and more departments, while a **종합병원** must have at least 100 beds and seven or more departments under the Medical Service Act, so it can handle more complex cases.",
          "At the top is the **상급종합병원** (tertiary hospital), where serious illness is treated. You should bring a **진료의뢰서** (referral letter) from a clinic or lower-tier hospital. Without one you can still be seen, but you pay the full initial consultation fee and a higher share of the rest."
        ],
        "table": {
          "head": [
            "Facility",
            "Best for",
            "You pay (outpatient, insured, 2025)"
          ],
          "rows": [
            [
              "의원 (clinic)",
              "Colds, sore throat, stomach ache, follow-ups",
              "30%"
            ],
            [
              "병원",
              "Illness needing inpatient care or several departments",
              "40%"
            ],
            [
              "종합병원",
              "Serious illness, tests and specialists",
              "50%"
            ],
            [
              "상급종합병원",
              "Critical illness, complex cases",
              "100% of consultation + 60% of the rest"
            ]
          ]
        }
      },
      {
        "heading": "Booking and the steps of a visit",
        "paragraphs": [
          "Small clinics usually accept walk-ins. Take a number at the desk, fill in the **문진표** (patient information form) and wait to be called. If you want certainty, phone ahead or book through Naver Map or KakaoTalk when the clinic supports it.",
          "In the room, describe your symptoms in simple Korean or open a translation app. The doctor examines you and writes a **처방전** (prescription); you pay at **수납** and collect the medicine from the pharmacy next door."
        ],
        "items": [
          "Headache — 머리가 아파요",
          "Fever — 열이 있어요",
          "Cough — 기침이 나요",
          "Stomach ache — 배가 아파요",
          "I am allergic to medicine — 약 알레르기가 있어요",
          "Do you speak English? — 영어 할 수 있어요?"
        ]
      },
      {
        "heading": "What will the visit cost?",
        "paragraphs": [
          "Under the National Health Insurance fee schedule for 2025, you pay **30%** at a 의원, **40%** at a 병원 and **50%** at a 종합병원. At a 상급종합병원 you pay 100% of the initial consultation and 60% of the remaining covered cost. Prescription medicine at the pharmacy also has a 30% copay.",
          "Not everything is covered. **비급여** services such as cosmetic treatment, glasses, braces, premium rooms or elective tests are paid in full. Ask “이거 보험 되나요?” (is this covered?) before you agree if you want certainty.",
          "Without insurance you pay 100% of the bill, so even a minor visit can become expensive. Among foreign residents who reported financial difficulty, **36.2%** said they had skipped care because of hospital costs in a survey published in 2026, so keep your insurance continuous."
        ]
      },
      {
        "heading": "What if you do not speak Korean?",
        "paragraphs": [
          "Large hospitals often have a **국제진료센터** (international clinic) with English-speaking staff. You can call **1345** for information in Vietnamese before you go, or ask your university's international office for a clinic used to foreign students.",
          "On campus, the **health centre** is often free or very cheap for students, staffed by nurses and sometimes a doctor. It is the first stop for a cold, a sick note or a vaccination; if you need a specialist, they will point you to the right place.",
          "Bring your **ARC** and insurance card if you have one. At reception, the two phrases you need are “예약했어요” (I have an appointment) and “처음 왔어요” (this is my first visit)."
        ]
      }
    ],
    "faq": [
      {
        "q": "How much does one visit cost without insurance?",
        "a": "You pay the full bill at that facility's rates, so the amount varies widely between a small clinic and a large hospital. Ask the desk for the price first, choose a 의원 for minor illness and complete your insurance registration as soon as you can. Do not rely on numbers you see online, because each hospital quotes differently."
      },
      {
        "q": "Do I need to book ahead?",
        "a": "Small clinics usually take walk-ins, but booking saves you a long wait. Hospitals and tertiary centres almost always require an appointment, and some departments ask for a referral. Calling ahead or checking Naver Map is the fastest way to confirm."
      },
      {
        "q": "Can I use my university insurance instead of NHIS?",
        "a": "No. University accident insurance covers only part of the cost and does not replace mandatory National Health Insurance. At the hospital, staff look you up by ARC number and apply NHIS benefits; private insurance, if you have it, usually means paying first and claiming a refund later."
      }
    ]
  },
  "muc-dong-bao-hiem-y-te-nhis-sinh-vien": {
    "title": "NHIS Health Insurance for International Students: Formula, Reduction and Payment",
    "description": "D-2 and D-4 students pay KRW 79,320 a month in 2026, 50% of the KRW 158,630 foreigner average. The formula, reduction rules and how to pay on time in 2026.",
    "sections": [
      {
        "heading": "How much do international students pay for health insurance?",
        "paragraphs": [
          "In 2026, D-2 and D-4 students pay **KRW 79,320 a month**, which is 50% of the KRW 158,630 average for foreign subscribers. The amount includes health insurance and long-term care, starts when your alien registration is complete, and is due before the 25th of each month."
        ]
      },
      {
        "heading": "How the premium is calculated",
        "paragraphs": [
          "Long-stay foreigners are assessed like Korean residents: **monthly income × 7.19%** plus **property points × KRW 211.5** (2026 rates). If the result is below the average, NHIS charges the average instead of the calculated amount.",
          "For students with little or no income and no property in Korea, the average is what applies in practice. In 2026 the foreign-subscriber average is **KRW 158,630**, made up of KRW 140,210 for health insurance and KRW 18,420 for long-term care. After the 50% reduction, you pay **KRW 79,320**.",
          "That is a small rise from KRW 76,390 in 2025. Rates are set annually, so your January bill may differ from December of the previous year; check the new notice rather than relying on an old figure."
        ],
        "table": {
          "head": [
            "Component",
            "2026 amount"
          ],
          "rows": [
            [
              "Health insurance rate",
              "7.19%"
            ],
            [
              "Long-term care rate",
              "0.9448%"
            ],
            [
              "Price per property point",
              "KRW 211.5"
            ],
            [
              "Foreign-subscriber average",
              "KRW 158,630/month"
            ],
            [
              "D-2, D-4 students after 50% reduction",
              "KRW 79,320/month"
            ],
            [
              "2025 amount",
              "KRW 76,390/month"
            ]
          ]
        }
      },
      {
        "heading": "Who gets the 50% reduction?",
        "paragraphs": [
          "**D-2** (degree study), **D-4** (language study), overseas Korean students and F-4 students get a 50% reduction. D-6 (religious) and G-1-6 holders get 30%.",
          "The reduction also requires monthly income of **KRW 300,000 or less** and a property tax base of **KRW 135 million or less**. NHIS applies it automatically by residence code, but if your records do not match, you can still be charged the full amount.",
          "If your first bill is higher than KRW 79,320, do not guess. Visit an NHIS branch or call **033-811-2000** to check before paying, because a small error can lead to arrears later."
        ]
      },
      {
        "heading": "How to pay, and what happens if you are late",
        "paragraphs": [
          "The bill is sent to the address you registered with NHIS. Pay **before the 25th** of each month for the following month by direct debit, virtual account, bank transfer, electronic payment, card at a branch, or the collection portal.",
          "Set up **자동이체** (direct debit) and **환급사전계좌** (a refund account) so you do not forget and can receive any refund. When you move, update your address with NHIS and your university so the bill does not go missing.",
          "Late payment does more than suspend your medical benefits. NHIS states that arrears can restrict visa extension, and contributions already paid are not refunded when you leave Korea."
        ]
      },
      {
        "heading": "Checking, correcting and leaving Korea",
        "paragraphs": [
          "You can check your premium and payment history in the **The건강보험** app or on the NHIS website. If something looks wrong, call **1577-1000** (press 7 for foreign-language service) or **033-811-2000** for Vietnamese.",
          "Before leaving Korea for good, notify NHIS and keep your receipts and confirmation. Insurance does not refund contributions already paid, but these documents matter for closing your record and avoiding later claims.",
          "When you return to study, you are registered again under your new ARC. Do not leave a long gap without checking, because benefits count only from the date you are re-registered."
        ]
      }
    ],
    "faq": [
      {
        "q": "Does KRW 79,320 include long-term care insurance?",
        "a": "Yes. The figure universities announce is the total monthly contribution, covering both health insurance and long-term care. If your bill lists them separately, add the two lines together before comparing."
      },
      {
        "q": "Will a part-time job remove the 50% reduction?",
        "a": "The reduction requires monthly income of KRW 300,000 or less and taxable property of KRW 135 million or less. If your income exceeds that and is recorded, the reduction may be adjusted. Ask NHIS before taking a job with higher pay."
      },
      {
        "q": "Can unpaid insurance block my visa extension?",
        "a": "It can. NHIS states that arrears restrict both medical benefits and visa extension. Before submitting an extension, check and clear any balance, because immigration checks this."
      }
    ]
  },
  "suc-khoe-tinh-than-du-hoc-sinh": {
    "title": "Mental Health While Studying in Korea: Campus Counselling and Helplines",
    "description": "Stress, insomnia and loneliness are common while studying abroad. Campus counselling is free; 109 and centres for foreigners can help when you need it.",
    "sections": [
      {
        "heading": "Who should you turn to when your mental health dips?",
        "paragraphs": [
          "When your mental health dips, you do not have to manage alone. Most universities offer **free counselling**, usually open to international students, and you can book online or by email. In a crisis, call **109** or go to a centre for foreign residents."
        ]
      },
      {
        "heading": "What are the signs that you should seek help?",
        "paragraphs": [
          "Missing home, feeling low and being tired for the first few weeks is a normal reaction to a new environment. What matters is when these feelings **last more than two weeks** and start affecting your studies, sleep or relationships.",
          "Signs that warrant support include insomnia or sleeping too much, a clear change in appetite, losing interest in things you used to enjoy, being unable to concentrate, persistent anxiety, or withdrawing from friends. Thoughts of harming yourself need help **immediately**, not later.",
          "This is not a question of willpower or weakness. Like a fever or stomach pain, mental health can need assessment and treatment; the sooner you speak up, the less you carry alone."
        ]
      },
      {
        "heading": "Campus counselling: free and confidential",
        "paragraphs": [
          "Most Korean universities have a **학생상담센터** (student counselling centre) staffed by professional counsellors. The first session is usually a conversation to understand the problem; together you then set goals and a number of sessions. What you say is confidential and is not recorded in your academic file.",
          "For example, Seoul National University's Center for Campus Life and Culture offers counselling for international students on **02-880-9535~8**. Other universities have a similar contact under Student Support on their website.",
          "If the issue is beyond counselling, the centre can refer you to a **정신건강의학과** (psychiatry department) at a hospital. Seeing a specialist does not mean you are seriously ill; it is the next step in care when it is needed."
        ]
      },
      {
        "heading": "Helplines and services off campus",
        "paragraphs": [
          "**109** is the Ministry of Health and Welfare's crisis line, free to call and able to connect you with emergency services when needed. If you are in immediate danger, call **119** to be taken to hospital.",
          "In Seoul, the **Seoul Foreign Residents Centre** runs free one-to-one counselling, five sessions, in Korean, English or Chinese. The 2026 programme accepts registrations from February to October at 40 Dosin-ro, Yeongdeungpo-gu; phone **02-2229-4900**.",
          "The **1345** hotline gives everyday information in Vietnamese, including medical facilities and procedures. You can also ask your university's international office for a list of English-speaking doctors or counsellors near campus."
        ]
      },
      {
        "heading": "How to ask for help",
        "paragraphs": [
          "You do not have to tell the whole story in the first session. Start with three things: what you feel, how long it has lasted, and which part of daily life it affects. Write them down first if you are afraid of forgetting or embarrassed to speak."
        ],
        "items": [
          "I cannot sleep — 요즘 잠을 못 자요",
          "I am very anxious — 너무 불안해요",
          "I would like counselling — 상담받고 싶어요",
          "I need to see a doctor — 의사 선생님을 만나고 싶어요",
          "Do you speak English? — 영어 할 수 있어요?"
        ]
      },
      {
        "heading": "Looking after yourself day to day",
        "paragraphs": [
          "Going to bed at a regular time, eating properly and moving a little every day steadies your mood. Stay in touch with family and one trusted friend, even when you feel like going quiet; regular contact matters more than long calls.",
          "Join a club or an international student group so you have people who share the experience. If you notice you are avoiding every activity, that is the point to book counselling rather than waiting until you feel better.",
          "Do not buy sleeping pills on your own or drink to fall asleep. These hide symptoms temporarily and can make the problem worse; let a doctor or pharmacist advise you."
        ]
      }
    ],
    "faq": [
      {
        "q": "Is campus counselling free?",
        "a": "Most universities provide it free to enrolled students, usually with a limit on sessions per semester. Ask about the number of sessions, their length and whether interpretation is available when you book. Off-campus services and specialist care may charge a fee."
      },
      {
        "q": "Can I speak Vietnamese on the 109 line?",
        "a": "If your Korean is not yet good enough to call 109, ask a roommate or your international office to call with you. For counselling in English, the Seoul Foreign Residents Centre is a better fit. If you are in danger, call 119 first."
      },
      {
        "q": "Does seeing a counsellor affect my visa?",
        "a": "No. Medical and counselling records are confidential and are not automatically sent to your university or immigration. Seeking care is not a reason to refuse a visa extension; what affects your visa is insurance arrears or a breach of residence rules."
      }
    ]
  },
  "cap-cuu-va-goi-119-han-quoc": {
    "title": "Calling 119 in Korea: How to Call, Ambulance Costs and Hospital Bills",
    "description": "A 119 ambulance is free across Korea. How to call, what to say, when to call 119 instead of going yourself, and the hospital costs that follow an emergency.",
    "sections": [
      {
        "heading": "When should you call 119, and does it cost anything?",
        "paragraphs": [
          "Call **119** when life is in danger or you need an ambulance. Fire-service ambulances are **free anywhere in Korea**, with no charge by distance; the hospital bill afterwards is what you pay under your insurance. When you call, give a clear address and the patient's condition."
        ]
      },
      {
        "heading": "When should you call 119?",
        "paragraphs": [
          "Call immediately for **chest pain, difficulty breathing, fainting, seizures, heavy bleeding, serious injury** or a traffic accident. Poisoning, severe burns, drowning and any case with a risk of death also belong here.",
          "Do not use 119 for a mild cold, a routine follow-up or simply to reach hospital faster. Ambulances are dispatched from the nearest station and may be needed elsewhere; an unnecessary call can delay someone who is critically ill.",
          "If you are unsure whether you need emergency care, call. The dispatcher will ask about symptoms and decide whether to send a vehicle or direct you to an appropriate facility."
        ]
      },
      {
        "heading": "How to call and what to say",
        "paragraphs": [
          "Dial **119** and say “구급차” (ambulance) or “응급환자” (emergency patient). The address needs a street name, building number, floor and a landmark; on campus, give the building name and the nearest gate."
        ],
        "items": [
          "I cannot breathe — 숨을 못 쉬어요",
          "Chest pain — 가슴이 아파요",
          "Heavy bleeding — 피가 많이 나요",
          "Unconscious — 의식이 없어요",
          "I had an accident — 사고가 났어요",
          "Please help me — 도와주세요"
        ]
      },
      {
        "heading": "119 ambulances and private ambulances",
        "paragraphs": [
          "Follow the dispatcher's first-aid instructions and **do not hang up** until told to. If someone nearby speaks better Korean, hand them the phone, and send someone down to meet the ambulance.",
          "You can send your location through the **119신고** app if you do not know the exact address. The app also lets you call without saying much, which helps when you are panicking or your Korean is limited."
        ],
        "table": {
          "head": [
            "Criterion",
            "119 ambulance",
            "Private/hospital ambulance"
          ],
          "rows": [
            [
              "Cost",
              "Free",
              "Charged by distance and service"
            ],
            [
              "Choice of hospital",
              "Nearest facility able to treat you",
              "Can be chosen on request"
            ],
            [
              "When to use",
              "Emergency, danger to life",
              "Planned transfer, private service"
            ]
          ]
        }
      },
      {
        "heading": "What the hospital bill looks like",
        "paragraphs": [
          "A free ambulance does not mean a free emergency. With insurance you pay **20%** for inpatient care and **30–60%** for outpatient care depending on the facility; non-covered items such as a private room or special supplies may be charged in full.",
          "Keep the **itemised bill and discharge papers** for your insurer or private policy. If the hospital asks for a deposit, clarify which items insurance covers and which it does not before you sign.",
          "Without insurance, emergency care can be very expensive. That is why you should keep National Health Insurance continuous, even in a semester when you do not see a doctor."
        ]
      },
      {
        "heading": "Prepare before you need it",
        "paragraphs": [
          "Save **119**, your address in Korean, your current medicines, allergies and an emergency contact in your phone. A paper copy in your wallet helps if the phone dies.",
          "Teach a roommate or relative how to call 119 and give your name. When you arrive in Korea, find the nearest hospital with an emergency department and save the address; do not wait until you need it.",
          "Some regions such as Chungnam, Chungbuk and Incheon offer three-way interpretation on 119 calls, but this is not nationwide. Do not rely on it completely; have your address written down and ask someone nearby for help."
        ]
      }
    ],
    "faq": [
      {
        "q": "Is the 119 ambulance really free?",
        "a": "Yes. According to 119.go.kr, fire-service ambulances are free nationwide, regardless of distance or the number of patients. Private ambulances and those run by hospitals charge a fee, so distinguish clearly when you call."
      },
      {
        "q": "Will 119 take me to the hospital I choose?",
        "a": "Not on personal request. The ambulance goes to the nearest facility able to handle your condition, because the aim is to save time. If you want a specific hospital, travel there yourself or use a private ambulance when your condition allows."
      },
      {
        "q": "How do I call 119 if I do not speak Korean?",
        "a": "Say “English” or the name of your language, and give the address slowly. If someone nearby speaks Korean, hand them the phone; the 119신고 app sends your location so the dispatcher can still find you. In some regions, the call centre can connect a three-way interpreter."
      }
    ]
  },
  "nha-thuoc-mua-thuoc-han-quoc": {
    "title": "Pharmacies and Medicine in Korea: Prescriptions, Cold Remedies and Pharmacists",
    "description": "In Korea, prescription drugs need a doctor's 처방전; cold medicine is sold at pharmacies, some at convenience stores. How to read the label and ask a pharmacist.",
    "sections": [
      {
        "heading": "Do you need a prescription to buy medicine in Korea?",
        "paragraphs": [
          "In Korea, a **약국** (pharmacy) sells over-the-counter medicine and dispenses prescriptions. Antibiotics and medicines for chronic conditions require a **doctor's prescription**; cold, pain and digestive remedies are usually available, and the pharmacist will advise you in person."
        ]
      },
      {
        "heading": "The three groups of medicine you will see",
        "paragraphs": [
          "**전문의약품** are prescription-only: antibiotics, blood-pressure medicine, sleeping pills and antidepressants are sold only with a 처방전. **일반의약품** are over-the-counter medicines bought at a pharmacy with the pharmacist's advice.",
          "**안전상비의약품** is a short list allowed in convenience stores, covering pain and fever relievers, cold medicine, digestive remedies and some patches. The list is set by the Ministry of Food and Drug Safety and is no substitute for seeing a doctor.",
          "Do not use leftover antibiotics, buy medicine from unknown online sellers or take someone else's pills. These habits mask symptoms and can cause resistance or a serious reaction."
        ]
      },
      {
        "heading": "From the clinic to the pharmacy",
        "paragraphs": [
          "The doctor writes a **처방전** with the medicine name, strength, doses per day and number of days. Take it to a pharmacy, usually next door to the clinic; the pharmacist prepares it, labels it and explains how to use it.",
          "For prescription medicine you pay **30%** of the price (2025 rate); insurance pays the rest. Over-the-counter medicine is paid in full, so ask the price first if money is tight."
        ],
        "items": [
          "Prescription — 처방전",
          "How do I take this? — 이 약 어떻게 먹어요?",
          "How many times a day? — 하루 몇 번이에요?",
          "After a meal? — 식후에 먹어요?",
          "Does it make you sleepy? — 졸려요?",
          "I am taking this medicine — 이 약을 먹고 있어요"
        ]
      },
      {
        "heading": "Reading the prescription and the box",
        "paragraphs": [
          "On the prescription, **1일 3회** means three times a day, **식후 30분** means 30 minutes after a meal, and **7일분** means a seven-day supply. **아침/점심/저녁** are morning, lunch and evening; do not map them onto your usual routine at home.",
          "On the box, **효능·효과** is the indication, **용법·용량** is how to take it and the dose, **주의사항** are precautions and **유효기간** is the expiry date. A photo or translation can help, but ask the pharmacist to confirm before you take anything.",
          "Cold medicines often contain acetaminophen; adding another pain reliever with the same ingredient can exceed the safe dose. Show the pharmacist everything you take, including supplements and medicine brought from Vietnam."
        ]
      },
      {
        "heading": "When should you go back to the doctor?",
        "paragraphs": [
          "A fever lasting more than three days, pain that worsens despite medicine, difficulty breathing, a rash, yellowing skin or bloody diarrhoea are reasons to go back. Do not keep self-medicating if symptoms do not improve within 3–5 days.",
          "If you have an allergic reaction such as hives, swollen lips or breathing trouble after taking medicine, stop it and go to a medical facility immediately. Bring the packaging or prescription so the doctor knows what you took.",
          "On your next visit, bring the old prescription and a list of current medicines. This avoids duplicate ingredients and helps the doctor understand why the last treatment did not work."
        ]
      },
      {
        "heading": "Finding a pharmacy and its opening hours",
        "paragraphs": [
          "Pharmacies display a green **약** sign or the word 약국; search “약국” on Naver Map and check the opening hours. Many close at lunch and on Sundays, though hospital pharmacies and busy districts may stay open later.",
          "Convenience stores sell only **안전상비의약품**, usually pain relievers, cold medicine, digestive remedies and patches. If symptoms are unclear, or you are pregnant or taking other medicines, go to a pharmacy instead of choosing alone.",
          "Keep the pharmacy receipt if you need to claim from private insurance. With National Health Insurance, the pharmacy deducts the covered portion at the counter, so you pay only your share."
        ]
      }
    ],
    "faq": [
      {
        "q": "Can I buy antibiotics without a prescription?",
        "a": "No. Antibiotics are prescription-only, and a pharmacy cannot sell them without a 처방전. If you have leftovers, do not reuse them, because the dose and the bacteria may be different; see a doctor for an appropriate prescription."
      },
      {
        "q": "Where can I buy cold medicine?",
        "a": "You can buy over-the-counter cold medicine at a 약국 and ask the pharmacist about your symptoms. Some products are on the 안전상비의약품 list and sold in convenience stores, but they are only for mild symptoms and short-term use."
      },
      {
        "q": "Does insurance cover prescription medicine?",
        "a": "Yes, for medicines on the covered list you pay about 30% of the prescription price. Non-covered medicines and over-the-counter products are paid in full. Ask the pharmacist “보험 되나요?” if you want to know beforehand."
      }
    ]
  },
  "dang-ky-mon-hoc-han-quoc": {
    "title": "Course registration at Korean universities: choosing, grabbing a seat and credits",
    "description": "Course registration in Korea runs in three rounds: cart, registration by year, and a correction week. Here are the credit caps, time slots and tactics you need.",
    "sections": [
      {
        "heading": "Is course registration in Korea hard?",
        "paragraphs": [
          "Course registration (수강신청) at a Korean university is not a single day but three rounds: a shopping cart, official registration by year, and a correction week. You do not win by luck; you win by knowing your credit cap, your year's time slot and your required courses."
        ]
      },
      {
        "heading": "Three rounds, skip none of them",
        "paragraphs": [
          "The first round is **예비수강신청**, a shopping cart: you load courses early without competing for seats. If fewer people load a course than its capacity, the school confirms it; Jeonbuk National University (JBNU) gives the example of a 60-seat class with 45 carts, where everyone is confirmed.",
          "The second round is **본 수강신청**, split into time slots by year so the server survives. For Chungnam National University (CNU) in semester 1 of 2025: fourth years registered on 5 February from 9:30–11:30, third years the same day 15:00–17:00, second and first years on 6 February, and all years 7–11 February.",
          "The third round is **정정기간**, usually the first week of term; CNU opened 4–10 March 2025 to add or drop courses. Classes below the minimum enrolment are cancelled (폐강), so never build a timetable around one section."
        ]
      },
      {
        "heading": "Credits: the number to know before you click",
        "paragraphs": [
          "JBNU caps registration at **18 credits** per semester; students with a 4.0+ GPA in the previous term may add 3, for 21. The minimum is 6 credits, or 1 from the eighth semester; registering below it counts as not studying and leads to expulsion (제적).",
          "International students can face a tighter cap: JBNU limits students with TOPIK 3 or below to **12 credits**. Other universities may set different numbers, so read your own academic rules (학칙) instead of asking friends.",
          "One limit few notice: pre-recorded e-learning courses are capped by proportion. Hanyang University limits them to **30% of credits**, and from semester 2 of 2025 undergraduates may register for only one such course per term."
        ]
      },
      {
        "heading": "Choosing courses: read before you click",
        "paragraphs": [
          "In the course catalogue (수강편람), every class has a **syllabus (강의계획서)**: grading, assignments, attendance weight, midterm and final. Five minutes here saves fifteen weeks.",
          "Do not stack two classes at the same time: CNU states that timetable clashes are cancelled. Do not forget departmental requirements and graduation prerequisites either; they often run only once a year.",
          "If you must retake a course, CNU allows it only for **C+ or below**, and the highest grade you can receive is **A0**. That calculation matters more than squeezing in another elective."
        ]
      },
      {
        "heading": "The first week and its traps",
        "paragraphs": [
          "Timetables can change lecturers or rooms after you register; CNU advises checking again before classes start. Screenshot your registration confirmation in case the system is wrong.",
          "To drop a course, do it before the **one-quarter mark** of the semester; JBNU does not allow drops after that. Missing the deadline usually means an F in your GPA.",
          "If a class is full, log in at the exact opening time, retry during the correction period and ask the department office. Never sit in a class that does not list your name."
        ],
        "table": {
          "head": [
            "Round",
            "Timing (CNU, semester 1 2025)",
            "What to do"
          ],
          "rows": [
            [
              "Cart (예비수강신청)",
              "31 Jan–3 Feb",
              "Load courses, check which ones are confirmed"
            ],
            [
              "Official registration",
              "5–11 Feb, by year",
              "Click in your own year's slot"
            ],
            [
              "Correction",
              "4–10 Mar",
              "Add, drop, replace cancelled classes"
            ]
          ]
        }
      }
    ],
    "faq": [
      {
        "q": "Can I register for more than 18 credits?",
        "a": "Yes, if your university allows it and you qualify. JBNU adds 3 credits for students with a previous-term GPA of 4.0 or above; CNU allows up to 21 for 3.75 and above. The exact figure is in each university's academic rules."
      },
      {
        "q": "Do international students have a credit limit?",
        "a": "Yes, depending on the university and TOPIK level. JBNU caps students with TOPIK 3 or below at 12 credits per semester; those with TOPIK 4 usually follow the general limit."
      },
      {
        "q": "Do I have to retake a failed course?",
        "a": "Not mandatory, but an F stays in your GPA. If you retake it, CNU accepts only courses graded C+ or below and caps the new grade at A0, so weigh a summer term carefully."
      }
    ]
  },
  "cach-tinh-diem-gpa-han-quoc": {
    "title": "How GPA works at Korean universities: the 4.5 scale, grades and scholarships",
    "description": "Korean GPA is a weighted average: grade points times credits, divided by total credits. Here is how the 4.5 scale converts and where scholarship cut-offs sit.",
    "sections": [
      {
        "heading": "How is GPA calculated in Korea?",
        "paragraphs": [
          "Korean GPA is a weighted average, not a plain average of letter grades. Each course's grade point (A+ = 4.5, A0 = 4.0, B+ = 3.5…) is multiplied by its credits, summed, then divided by total credits. The 4.5 scale is the most common, but some universities use 4.3."
        ]
      },
      {
        "heading": "The formula and a worked example",
        "paragraphs": [
          "Myongji University (MJU) states the formula as **the sum of (credits × grade points) divided by total registered credits**, rounded to two decimal places; P/N courses are excluded.",
          "Suppose you have an A+ in a 3-credit course, a B+ in a 3-credit course and an A0 in a 2-credit course. The total is 13.5 + 10.5 + 8 = 32; divided by 8 credits, the GPA is **4.00**.",
          "A 1-credit course therefore matters less than a 3-credit one. That is why failing a major course hurts more than a weak grade in an elective."
        ]
      },
      {
        "heading": "4.5 versus 4.3: do not convert by multiplication",
        "paragraphs": [
          "The 4.5 scale has no A−: A+ 4.5, A0 4.0, B+ 3.5, B0 3.0, C+ 2.5, C0 2.0, D+ 1.5, D0 1.0, F 0. The 4.3 scale has A− at 3.7 and A+ at only 4.3.",
          "Yonsei University uses the 4.3 scale and sets its academic warning threshold at **1.75/4.3**. Reading 1.75 against a 4.5 scale will make you misjudge how serious it is.",
          "When applying for scholarships or transferring, ask for the university's own conversion table instead of doing the arithmetic yourself, because every school has its own."
        ]
      },
      {
        "heading": "How scholarships read your GPA",
        "paragraphs": [
          "Konkuk University published its international student scholarship criteria for semester 2 of 2026: a minimum **3.0 GPA** and **12 credits** in the previous term.",
          "The real cut-off is much higher because awards are ranked. The **100% tuition** award started at 4.18 (non-STEM), 4.16 (STEM) and 4.50 (international college); the 60% award at 3.90/3.78/4.20; the 30% award at 3.69/3.50/4.07.",
          "Cut-offs move every term with the quality of the cohort, so those numbers are a reference, not a contract."
        ]
      },
      {
        "heading": "Raising your GPA without adding courses",
        "paragraphs": [
          "Prioritise retaking a failed course: replacing an F with an A0 lifts your GPA more than adding a B+ course. At CNU, retakes are limited to C+ or below and capped at A0.",
          "Understand how each class is graded: MJU grades **on a curve**, with A+ capped at 20% and the A+/A0 group at 40%, so large classes are usually more competitive than small ones.",
          "Do not skip attendance: MJU makes any student missing more than one-fifth of classes an automatic F, and three late arrivals count as one absence."
        ],
        "table": {
          "head": [
            "Letter grade",
            "4.5 scale",
            "4.3 scale"
          ],
          "rows": [
            [
              "A+",
              "4.5",
              "4.3"
            ],
            [
              "A0",
              "4.0",
              "4.0"
            ],
            [
              "A−",
              "—",
              "3.7"
            ],
            [
              "B+",
              "3.5",
              "3.3"
            ],
            [
              "B0",
              "3.0",
              "3.0"
            ],
            [
              "C+",
              "2.5",
              "2.3"
            ],
            [
              "C0",
              "2.0",
              "2.0"
            ],
            [
              "D+",
              "1.5",
              "1.3"
            ],
            [
              "D0",
              "1.0",
              "1.0"
            ],
            [
              "F",
              "0",
              "0"
            ]
          ]
        }
      }
    ],
    "faq": [
      {
        "q": "Is a 3.5/4.5 GPA good?",
        "a": "It is decent but not enough for a full scholarship. In semester 2 of 2026, Konkuk's 100% tuition award started at 4.16–4.50 depending on the college; 3.50 sat in the 30% band for STEM."
      },
      {
        "q": "Can an F be removed from my GPA?",
        "a": "It stays in your academic history, but you can retake the course to replace the grade. CNU limits retakes to C+ or below and caps the new grade at A0."
      },
      {
        "q": "Do P/F courses count toward GPA?",
        "a": "No. MJU states that P/N courses are excluded from the GPA formula, so they neither raise nor lower your average."
      }
    ]
  },
  "nghi-hoc-tam-thoi-han-quoc": {
    "title": "Leave of absence (휴학) on a D-2 visa: conditions, duration and your visa",
    "description": "If you take a leave of absence on D-2, you must leave Korea within 15 days because the visa stops being valid. Here are the conditions and how to return.",
    "sections": [
      {
        "heading": "Taking a leave of absence on D-2: what happens?",
        "paragraphs": [
          "When you take a leave of absence (**휴학**) on a D-2 visa, the visa stops being valid once the university approves it, and you must leave Korea within **15 days**. This is not an internal school matter: the day the university processes it starts the clock, and staying past it makes you an overstayer."
        ]
      },
      {
        "heading": "Conditions and timing",
        "paragraphs": [
          "Konkuk University rules: if you have already paid tuition, you must apply before **midterm exams** begin; if you have not paid, before 10 March (semester 1) or 10 September (semester 2). Tuition already paid is carried over, so you do not pay twice when you return.",
          "The leave is granted for **1 year**; you can apply to return after 6 months. Extending it requires a new application, it is not automatic; if it expires with no action, you are expelled (제적).",
          "For students admitted from 2024, Konkuk limits personal leave to **6 semesters** in total (4 semesters for transfer students)."
        ]
      },
      {
        "heading": "The visa: 15 days, no automatic exception",
        "paragraphs": [
          "Konkuk states plainly: during a leave of absence you **may not reside in Korea**, and the D-2 loses effect from the day the college processes it. Leaving within 15 days is an obligation, not advice.",
          "To resume, you obtain a new **standard admission letter (표준입학허가서)** from the university and apply for a new visa at an embassy; you cannot extend the old visa in place. Get the paperwork before you fly, not days before term starts.",
          "If you have an exceptional reason, ask immigration (출입국) before the deadline; do not simply stay because you assume an extension will be granted."
        ]
      },
      {
        "heading": "Illness or accident: possible, not guaranteed",
        "paragraphs": [
          "The Study in Korea guidebook states that leave for personal reasons or insufficient credits **does not qualify for a D-2 extension**, but illness or accident may be considered for retaining status.",
          "That is a conditional exception, not a right. You will usually need hospital records, a written explanation in Korean, and submissions to both the university and immigration before your permitted stay ends.",
          "Do not take leave first and ask afterwards; the reverse order is often refused."
        ]
      },
      {
        "heading": "Checklist before you fly",
        "paragraphs": [
          "Confirm the 휴학 status in the portal, print the certificate, vacate the dorm and settle your housing contract, and suspend insurance and your bank account.",
          "Book a flight within **15 days** as soon as you know the processing date, because the clock starts then, not when you receive the email.",
          "Before leaving, ask the international office what you need for the return: transcripts, the leave certificate, a new admission letter and deadlines."
        ],
        "table": {
          "head": [
            "Step",
            "Timing",
            "Note"
          ],
          "rows": [
            [
              "University approves 휴학",
              "Day 0",
              "D-2 starts losing effect"
            ],
            [
              "Departure",
              "Within 15 days",
              "Staying is overstaying"
            ],
            [
              "New visa",
              "Before term starts",
              "Requires a new standard admission letter"
            ]
          ]
        }
      }
    ],
    "faq": [
      {
        "q": "Can I stay in Korea during a leave of absence?",
        "a": "Not under the normal route. Konkuk states that students on leave may not reside in Korea and must depart within 15 days; the D-2 loses effect on the day the university processes it."
      },
      {
        "q": "Does one semester off cancel my visa?",
        "a": "Yes. D-2 is tied to active study; a leave ends its validity even for a single term. To return you apply for a new visa rather than extending the old one."
      },
      {
        "q": "Can I stay if I am ill?",
        "a": "It may be considered, but it is not automatic. The Study in Korea guidebook lists illness and accident as exceptions to the D-2 extension rule; you need medical documents and must ask immigration first."
      }
    ]
  },
  "canh-bao-hoc-vu-han-quoc": {
    "title": "Academic warning (학사경고) in Korea: does it affect your visa and how to recover",
    "description": "An academic warning does not cancel your visa immediately, but three can lead to expulsion. Here are the thresholds, D-2 effects and how to fix your grades.",
    "sections": [
      {
        "heading": "Does an academic warning cost you your visa?",
        "paragraphs": [
          "**Not immediately.** 학사경고 is a university warning issued when your semester GPA falls below a threshold, and it does not by itself cancel a D-2 visa. But three warnings lead to expulsion (제적), which is when status is lost, and each warning weakens your next visa extension."
        ]
      },
      {
        "heading": "Thresholds differ by university",
        "paragraphs": [
          "The Study in Korea guidebook gives the common range as **1.5–2.0 on the 4.5 scale**, depending on the university and year; three accumulated warnings lead to expulsion.",
          "Yonsei University, for example, issues a warning below **1.75/4.3**. Because the scale differs, do not compare that directly with 1.75/4.5.",
          "These are reference points, not a common standard: a university may add its own conditions, so read your own academic rules."
        ]
      },
      {
        "heading": "What happens in the next semester",
        "paragraphs": [
          "Yonsei requires a warned student to receive **advising from a supervisor or the department** and submit a confirmation before registering for the next semester.",
          "JBNU cuts the registration cap by **3 credits** for a warned student the following term; CNU also cuts 3 credits if the student does not complete the programme set by the president.",
          "Scholarships are easily lost too: Konkuk requires at least a 3.0 GPA and 12 credits each term, so one bad semester is enough to lose the award."
        ]
      },
      {
        "heading": "The visa: when it becomes dangerous",
        "paragraphs": [
          "D-2 extensions assess whether you maintain at least a **C average (2.0)**. The guidebook notes that a GPA below D (1.0) gets closer scrutiny, and that an academic warning may count against you at extension.",
          "If you are expelled after three warnings, you lose student status and must leave Korea or change visa category; that is when the visa is genuinely lost.",
          "One warning is rarely enough to refuse an extension, but do not let it become two and then three."
        ]
      },
      {
        "heading": "How to recover",
        "paragraphs": [
          "Check your grades as soon as they are published and request a review within the deadline; input errors do happen and can be corrected.",
          "Retake courses graded C+ or below to replace the grade, but remember CNU's **A0** cap. A 3-credit course moving from F to A0 lifts a GPA more than a new B+ course.",
          "Lighten your next semester, use the summer term to clear failed courses, and see an adviser before choosing classes. If illness or family circumstances are behind the drop, ask for support before grades collapse.",
          "Do not hide the warning from the international office: they are the people who handle your visa extension."
        ],
        "table": {
          "head": [
            "Source",
            "Warning threshold",
            "Consequence"
          ],
          "rows": [
            [
              "Study in Korea guidebook",
              "1.5–2.0 / 4.5",
              "3 warnings → expulsion, disadvantage at visa extension"
            ],
            [
              "Yonsei",
              "1.75 / 4.3",
              "3 warnings → expulsion, advising required before registration"
            ],
            [
              "JBNU",
              "Per university rules",
              "3-credit cut to the registration cap next term"
            ]
          ]
        }
      }
    ],
    "faq": [
      {
        "q": "Does one academic warning cancel my visa?",
        "a": "No. A warning is an academic measure, not an immigration decision. The risk lies in your next D-2 extension and in accumulating three warnings."
      },
      {
        "q": "What happens after three warnings?",
        "a": "You are expelled under the common rule. You then lose student status and must leave Korea or change visa category."
      },
      {
        "q": "Can a warning be erased?",
        "a": "It stays on your record, but the next semester's GPA is calculated separately. At Yonsei, a student expelled for grades may reapply only after two years."
      }
    ]
  },
  "luan-van-thac-si-han-quoc": {
    "title": "Writing a master's thesis in Korea: process, Korean language, timing and defence",
    "description": "A Korean master's takes about two years, 24 credits and a defence before at least three examiners. Here are the conditions, timeline and TOPIK 4 rule.",
    "sections": [
      {
        "heading": "The master's thesis in Korea at a glance",
        "paragraphs": [
          "A Korean master's programme usually runs **2 years** for about **24 credits**, plus a foreign-language exam, a comprehensive exam and a thesis defended before **at least three examiners**. International students usually must submit **TOPIK 4** before they can register for the defence."
        ]
      },
      {
        "heading": "Who can register for the defence",
        "paragraphs": [
          "Hankuk University of Foreign Studies (HUFS) lists: registration from **semester 4**, completed credits, passes in the foreign-language and comprehensive exams, completion of Thesis Guidance I (논문지도 I), and TOPIK 4 or above for international students.",
          "The timeline: apply in early March and September; defend between April–June or October–December; submit results in June/December; upload the thesis file in July/January.",
          "This is one university's calendar, but the semester structure is similar at most Korean universities."
        ]
      },
      {
        "heading": "The process from supervisor to library",
        "paragraphs": [
          "The first step is choosing a **supervisor (지도교수)** at the start of semester 3 or earlier, then drafting a proposal and defending it (제안심사). Thesis Guidance I and II follow over one or two terms.",
          "Once eligible, you file the thesis registration (학위청구논문), the university forms a committee, you defend, revise according to their comments, run a plagiarism check and submit the final copy to the library.",
          "HUFS also requires a **research ethics training certificate** and a Turnitin similarity report; one missing document sends the file back."
        ]
      },
      {
        "heading": "Korean: is TOPIK 4 enough?",
        "paragraphs": [
          "TOPIK 4 is the common administrative threshold for submitting a thesis, but it is not academic writing ability. Reading sources and drafting chapters in Korean is a different job.",
          "Many departments still require the thesis in Korean even when courses are taught in English. Ask your department about the submission language **before** choosing a topic, not in your final term.",
          "A practical approach: read two or three master's theses from your department, copy their structure and vocabulary, and ask your supervisor to review chapter by chapter rather than writing in one go."
        ]
      },
      {
        "heading": "Time, cost and the late-graduation trap",
        "paragraphs": [
          "The standard plan is four semesters. If you are not finished, HUFS allows **research registration (연구등록)** to keep your status instead of paying full tuition.",
          "Do not forget to extend your D-2 before it expires; a certificate confirming you are working on the thesis is one of the documents proving you are still studying.",
          "Printing, plagiarism checks and travel to the defence are small but real costs; ask the department in advance so nothing surprises you."
        ],
        "table": {
          "head": [
            "Milestone",
            "Timing (HUFS)",
            "What to do"
          ],
          "rows": [
            [
              "Choose supervisor",
              "Start of semester 3",
              "Agree on the topic"
            ],
            [
              "Register for defence",
              "Early March / September",
              "Credits, exams, Thesis Guidance I, TOPIK 4"
            ],
            [
              "Defence",
              "April–June / October–December",
              "Committee reviews and comments"
            ],
            [
              "Final submission",
              "July / January",
              "PDF, plagiarism check, printed copies"
            ]
          ]
        }
      }
    ],
    "faq": [
      {
        "q": "Is TOPIK 4 mandatory?",
        "a": "For international students at many universities, yes. HUFS requires TOPIK 4 or above when registering the thesis; other universities may accept an English test instead, so ask your department."
      },
      {
        "q": "Can I write the thesis in English?",
        "a": "It depends on the department and programme. Many science and engineering departments allow English; humanities and social science departments often require Korean. Confirm with the department before choosing a topic."
      },
      {
        "q": "Does a late graduation affect my visa?",
        "a": "Not if you remain registered for coursework or research and extend your D-2 on time. The problem is staying past your permitted period without an extension."
      }
    ]
  },
  "van-hoa-hoc-duong-han-quoc": {
    "title": "Korean university culture: 선후배, team projects, 회식 and talking to professors",
    "description": "Korean campus life runs on age-based hierarchy (선후배), graded group projects (팀플), group dinners (회식) and honorifics with professors. Here is what to expect.",
    "sections": [
      {
        "heading": "What does Korean university culture consist of?",
        "paragraphs": [
          "Three things shape almost every day of your degree: **age-based hierarchy** (선후배), **group projects** (팀플) and **group socialising** (회식, MT). Professors are addressed in honorifics, classes are competitive, and many courses are graded on a curve. Understand these three and your classmates' behaviour stops being a mystery."
        ]
      },
      {
        "heading": "선후배: whoever enrolled first has seniority",
        "paragraphs": [
          "In a class, **your admission year decides rank**, not your age. Whoever entered the school earlier is 선배 (senior); you are 후배 (junior). Koreans use age to choose speech style, and on campus they add the year: same age but enrolled earlier still makes them 선배님.",
          "A sunbae has real duties: showing you how course registration works, passing on old exam papers, introducing you to a club, sometimes paying for the first meal. A hoobae answers by greeting first, pouring drinks with both hands, texting politely and never using a bare name. It is a **two-way exchange**, not hazing; but if you only take and never return the gesture, the relationship cools fast.",
          "On a first meeting, **“선배님”** is the safest address. Do not use “씨” for someone older, and do not call them by name alone."
        ]
      },
      {
        "heading": "팀플: group work is a graded subject, not a side task",
        "paragraphs": [
          "팀플 (team projects) carry a large share of the grade in many courses, especially major courses and English-taught classes. Teams are usually small, with a leader, a KakaoTalk group chat and work split by deliverable. Your individual mark can be **adjusted by peer evaluation** at the end.",
          "The real barrier for international students is language and decision-making. Korean students often debate rapidly in Korean and only then ask your opinion, and “it's fine” can be pure politeness. The Korea Herald documented exactly this: an international student asked to redo her slides several times without being told why.",
          "Three habits keep you from being left out: claim **one clearly defined piece of work** in the first meeting, post written updates in the group chat, and say out loud when you do not understand. Silence reads as zero contribution."
        ]
      },
      {
        "heading": "회식 and MT: drinking is for people who drink",
        "paragraphs": [
          "회식 is a group meal after class, usually with alcohol. For Koreans, eating together is how **hierarchy loosens** and people talk honestly; Korea.net describes hoesik as a ritual that turns colleagues into family. On campus, its variants are OT and MT.",
          "MT (Membership Training) is a **one-to-three-day** trip early in the year, usually in April, for freshmen to meet their cohort and clubs. You sleep in shared rooms, play games and eat dinner together. It is optional, but it is where class relationships form fastest.",
          "You have the right to refuse alcohol. The safe line is “저는 술을 못 마셔요” (I can't drink), then raise a glass of water instead. If someone pushes, change seats or leave early; no decent person will force you to drink until you lose control."
        ]
      },
      {
        "heading": "Talking to professors: short, polite, with your student number",
        "paragraphs": [
          "A professor is always **교수님**; refer to yourself as “저” and use the **-습니다/-요** endings. Do not open with “안녕하세요” and jump straight into a request; state the course, your student number, the problem and what you have already tried.",
          "Give the email a clear subject: “[Course name] 질문 있습니다 – Hong Gildong 20261234”. Keep the body short and name attachments properly. If you need a meeting, ask for office hours instead of knocking on the door. Korean professors reply more slowly than you expect, so ask at least a week before the deadline.",
          "In class, cutting off a professor is a serious mistake. Raise your hand, wait your turn, and if you want to disagree, open with “교수님, 제가 이해한 바로는…” rather than “아니요”."
        ]
      },
      {
        "heading": "What to do in the first week",
        "paragraphs": [
          "These four small tasks save you a whole semester. Do not wait until the first assignment to start meeting people."
        ],
        "items": [
          "Attend the department orientation and write down the professor, teaching assistant and class rep.",
          "Join the class and cohort group chats; exam notices often appear nowhere else.",
          "Check the midterm dates as soon as you get the syllabus, and do not book a flight home around exam week.",
          "Pick one small club so you know somebody before exam season."
        ]
      }
    ],
    "faq": [
      {
        "q": "Do Korean students discriminate against international students?",
        "a": "Some international students do get left out of groups, but it usually comes from language barriers and work habits rather than malice. The practical fix is to claim clear tasks, keep written updates and ask the professor to step in if the team leader never assigns you work."
      },
      {
        "q": "Will I be isolated if I do not drink?",
        "a": "Not if you still show up and still talk. Say “저는 술을 못 마셔요” up front, toast with water and stay until the meal ends. Koreans are more put off by someone who declines without explaining than by someone who simply does not drink."
      },
      {
        "q": "Is MT mandatory?",
        "a": "No. MT is a voluntary department or club activity with a fee. Skipping it costs you one chance to meet your cohort, but it does not affect your grades or student status."
      }
    ]
  },
  "phep-lich-su-o-han-quoc-du-hoc-sinh": {
    "title": "Korean etiquette for students: names, bows and when 반말 is allowed",
    "description": "In Korea, default to honorifics (존댓말), bow when you greet anyone older, use a title plus 님, and switch to 반말 only when an older person invites you to do so.",
    "sections": [
      {
        "heading": "What is the minimum etiquette in Korea?",
        "paragraphs": [
          "Default to **존댓말** with anyone you are not close to, **bow** when greeting someone older or a professor, address people by **title + 님**, and use **반말** only after the other person says “말 놓으세요”. A little politeness in the right place saves you a lot of misunderstandings later."
        ]
      },
      {
        "heading": "Address: never use a bare name",
        "paragraphs": [
          "Many languages let you call people by name alone; Korean does not. For anyone older, use **선배님, 교수님, 사장님, 부장님**; for an older stranger, “아저씨/아주머니” sounds friendly but can come across as too familiar, so “저기요” is safer when calling staff.",
          "“씨” is only for peers or people below you, and rarely stands alone with a name. “너” is effectively banned with anyone older. 형/누나/오빠/언니 come only after both sides agree; using them early reads as overstepping.",
          "One useful exception: Koreans often call you “학생” or your name plus 씨 when they do not know your age. You can answer an older stranger with “선생님”, but at a university a professor must be 교수님."
        ]
      },
      {
        "heading": "Bowing: how low is enough",
        "paragraphs": [
          "Greeting a professor or an older person: bow **low, without rushing**, hands in front of your stomach, eyes down. Greeting friends: a slight nod is enough, and a deep bow looks strange. When you enter a meeting room, classroom or someone's home, bow once before walking in.",
          "On the phone, “여보세요” is enough; bowing is for face-to-face meetings. If you are seated when an older person walks in, standing up is the default courtesy, except in a cinema or on a bus.",
          "Never fold 90 degrees at a same-age friend: Koreans read it as distance or sarcasm, not respect. A slight bow, eye contact and a smile is the right register."
        ]
      },
      {
        "heading": "반말: only when you are invited",
        "paragraphs": [
          "Koreans switch to 반말 by **age and relationship**, not by how close you feel. The standard invitation is “우리 말 놓을까요?” or “편하게 말씀하세요”. The older person must offer first; you do not drop your own speech level.",
          "Same age (동갑) does not automatically mean 반말 either. If you are unsure, stay in 존댓말; Koreans respect a foreigner who is slightly too polite far more than one who is too casual.",
          "Never use 반말 with professors, school staff, shop workers, drivers or anyone older. This is the mistake people remember longest."
        ]
      },
      {
        "heading": "Korean age changed in 2023",
        "paragraphs": [
          "Since **28 June 2023**, Korea uses international age in documents and contracts, so the “Korean age” that added one or two years now survives only in daily life. Asking someone's age when you first meet is still normal, because it decides how you address them.",
          "When asked, answer directly: “저는 2004년생이에요” (I was born in 2004). Do not ask an older person's age in front of a group, and do not guess age from appearance.",
          "The table below covers the safest forms for the situations you meet every day. When in doubt, choose the more polite column."
        ],
        "table": {
          "head": [
            "Situation",
            "Address them as",
            "Note"
          ],
          "rows": [
            [
              "Professor",
              "교수님",
              "Always honorific, even if young"
            ],
            [
              "Senior in your programme",
              "선배님",
              "Even if you are the same age"
            ],
            [
              "A classmate you are close to",
              "Name + 씨 or 반말",
              "Only after both agree"
            ],
            [
              "Stranger, calling staff",
              "저기요",
              "Not “아저씨” to younger staff"
            ],
            [
              "Boss or manager",
              "사장님, 부장님",
              "Title + 님"
            ],
            [
              "Junior in your programme",
              "후배, first name",
              "First name is fine, still polite"
            ]
          ]
        }
      }
    ],
    "faq": [
      {
        "q": "Can I call a university professor “선생님”?",
        "a": "It is not grammatically wrong, but it is imprecise. At a Korean university, faculty are 교수님; 선생님 is for school teachers or instructors at a private academy. Use 교수님 in email, in class and when introducing them."
      },
      {
        "q": "Will bad honorifics make people think less of me?",
        "a": "Do not worry about grammar slips; Koreans remember how you address them. A wrong verb ending is fine, but a bare name or 반말 to someone older is the serious error. When unsure, use 존댓말."
      },
      {
        "q": "How long until I can use 반말 with Korean friends?",
        "a": "There is no fixed timeline. Koreans often take months before suggesting “말 놓자”, and they make the suggestion first. If they still use 존댓말 despite being close, keep using it; do not switch on your own."
      }
    ]
  },
  "ket-ban-voi-nguoi-han-quoc": {
    "title": "Making Korean friends: four channels that work and the mistakes to avoid",
    "description": "Making Korean friends is hard because of language and closed social circles. Clubs, buddy programmes, language exchange and classes are four channels that work.",
    "sections": [
      {
        "heading": "Is it hard to make Korean friends?",
        "paragraphs": [
          "Harder than you expect, but not because Koreans are cold. They are **polite and keep their distance** with newcomers, socialise in groups they formed long before university, and are shy about speaking English. What you need is to **meet the same person repeatedly** inside an activity that exists for its own reason."
        ]
      },
      {
        "heading": "Why it is hard: three real barriers",
        "paragraphs": [
          "The first barrier is language. When your Korean is slow, Koreans tend to switch to English or drop the conversation; many international students described exactly this to The Korea Herald.",
          "The second is that friend groups are already closed. Koreans usually keep the circle they formed before university and expand it slowly. In group projects, international students often get the presentation slide and then have it rewritten several times without explanation.",
          "The third is indirect speech. Korea.net quoted a Russian student: in Korea, if people dislike something, they will not say it outright. So “let me think about it” often means no, and you have to read the silence, not just the sentence."
        ]
      },
      {
        "heading": "The four channels that actually work",
        "paragraphs": [
          "Pick a channel with a **weekly repeated activity**, not the one with the most Koreans in the room. These four keep you in front of the same group long enough to become familiar."
        ],
        "items": [
          "**동아리 (student club)** — small group, fixed meetings, seniors who teach you. Fastest channel, but it asks for a few months of commitment.",
          "**Buddy or mentor programme** — the university pairs you with a Korean student. SNU Buddy is known for its Buddy Matching; Yonsei has run Mentors Club since 2002.",
          "**Language exchange** — a Korean wants Vietnamese, you want Korean. Works with a fixed schedule, fails when it is only texting.",
          "**Classes and international clubs** — Korean language classes, major courses with group work, or the Vietnamese student association at your school."
        ]
      },
      {
        "heading": "Language exchange: do not turn your partner into a free tutor",
        "paragraphs": [
          "A proper session splits **30-60 minutes of Korean and 30-60 minutes of Vietnamese**, with topics prepared in advance. Do not let every meeting become you asking grammar questions while they answer.",
          "Correct each other, but do not correct every sentence; pick three to five repeated errors and write them down. End with food or a walk, because Korean relationships form over a meal, not in a classroom.",
          "If you only want free practice, say so at the start. Koreans care about balance; the side that only takes gets cut off."
        ]
      },
      {
        "heading": "Six common mistakes",
        "paragraphs": [
          "None of these is rude on its own, but together they put you in the “hard to get close to” box. Most come from applying home habits to Korean classmates."
        ],
        "items": [
          "Spending every break with Vietnamese friends, then complaining that you have no Korean friends.",
          "Expecting K-drama friendship: best friends after one meeting.",
          "Asking age, salary or grades on the first meeting, before any closeness.",
          "Declining three invitations in a row; Koreans read that as disinterest.",
          "Leaving messages unanswered, or replying two days later with no explanation.",
          "Missing the indirect signal and pushing harder after they have already said “it's a bit difficult”."
        ]
      }
    ],
    "faq": [
      {
        "q": "Do Koreans like it when foreigners speak Korean?",
        "a": "Yes, even when you make mistakes. What bothers them is a foreigner who lives here for years without trying. One correctly used greeting or thank-you builds more goodwill than fluent English."
      },
      {
        "q": "Should I invite a Korean friend out one-on-one?",
        "a": "Yes, but start with a group. Koreans feel safer in a party of three or four and go one-on-one after a few meetings. Pick a restaurant whose prices and dishes you know, so they are not the one choosing for you."
      },
      {
        "q": "How long does it take to become close friends?",
        "a": "Usually months, measured in meetings rather than messages. Koreans call someone a “친한 친구” after eating together, hanging out and getting through at least one difficult thing together."
      }
    ]
  },
  "cau-lac-bo-truong-han-quoc": {
    "title": "Student clubs at Korean universities: types, how to join, real benefits",
    "description": "Korean university clubs (동아리) recruit at the start of each semester's club fair, from major-related societies to sports, arts and international student clubs.",
    "sections": [
      {
        "heading": "What is 동아리 and is it mandatory?",
        "paragraphs": [
          "동아리 is a student club: **not mandatory**, but the backbone of Korean campus life. Universities run a **club fair** at the start of each semester so clubs can recruit. Joining one is the fastest way to get Korean practice and a fixed group of friends."
        ]
      },
      {
        "heading": "Types of clubs",
        "paragraphs": [
          "Every university has a wide range of clubs, grouped by category. Yonsei lists six main groups: performance, social activities, religion, creative arts, sports, and academic and culture.",
          "Do not judge by the club name. Two “academic” clubs can differ completely: one meets weekly, another runs once a semester. Ask about meeting frequency before you pay the fee."
        ],
        "table": {
          "head": [
            "Club type",
            "Examples",
            "Good for"
          ],
          "rows": [
            [
              "Major and academic",
              "Economics, coding, law societies",
              "People who want more than lectures"
            ],
            [
              "Sports",
              "Football, hiking, judo, swimming",
              "People who want exercise and fast friends"
            ],
            [
              "Arts and performance",
              "Band, dance, choir, photography",
              "People with an existing hobby"
            ],
            [
              "Religion and volunteering",
              "Buddhist, Catholic, volunteer clubs",
              "People who want community service"
            ],
            [
              "International and exchange",
              "Mentors Club, Yonsei Global, SNU Buddy",
              "New international students with weak Korean"
            ]
          ]
        }
      },
      {
        "heading": "How to join: fair, form, interview",
        "paragraphs": [
          "The main door is the **club fair** at the start of the semester, usually in the campus square or student union building. You visit each table, leave your number and get invited to an introduction session. Larger clubs recruit through an online form and a short interview.",
          "Big clubs often require **at least a two-semester commitment**; Yonsei states this for major student clubs. If you are only exchange for one semester, choose a club under the international office or an international student club.",
          "There is a membership fee covering food and activities. Ask before paying; do not assume every club charges the same."
        ]
      },
      {
        "heading": "The real benefits and the real cost",
        "paragraphs": [
          "The clearest benefit is **conversational Korean**: you hear the same group every week and pick up slang and humour that no class teaches. The second is a network: club seniors tell you which courses to take, how to apply for internships, where to find housing.",
          "The cost is time. A performance club can take two or three evenings a week, right in exam season. Choose **one club, two at most**, and state your schedule up front.",
          "Do not join just to pad a CV. Korean interviewers ask what you actually did in the club, not how many clubs you belonged to."
        ]
      },
      {
        "heading": "Clubs made for international students",
        "paragraphs": [
          "Most large universities have organisations for international students. SNU has SISA (founded in March 2007), SNU Buddy for one-to-one matching with Korean students, and ISO representing students from different countries.",
          "Yonsei has Mentors Club (since 2002) and Yonsei Global (since 2003) under the international office, plus the Vietnamese Student Association VSAY. These are the easiest entry point if your Korean is not yet good enough for a major club audition.",
          "The weakness is that you can stay inside an English-speaking bubble. Use it as a bridge for one semester, then move to a Korean club."
        ]
      },
      {
        "heading": "How not to get left behind",
        "paragraphs": [
          "Clubs die from silent members, not from a lack of talented ones. These five habits keep you in the group after the first enthusiastic week."
        ],
        "items": [
          "Show up consistently for the first four weeks; that is when the group forms its habits.",
          "Take one small job: attendance, photos, keeping the group chat alive.",
          "Learn 20 club-specific words before the second meeting.",
          "Go to the meal after the meeting; that is where the real relationships form.",
          "If you cannot come, say so in advance instead of disappearing."
        ]
      }
    ],
    "faq": [
      {
        "q": "Can I join a club if my Korean is weak?",
        "a": "Yes, for sports, volunteering and international student clubs. Performance and academic clubs usually interview in Korean and expect you to follow the meeting. The practical route is one semester in an international club while you study, then switch."
      },
      {
        "q": "Do clubs charge a fee?",
        "a": "Most charge a membership fee, plus food and activity costs. Ask about the fee and the meeting schedule before paying; a good club can answer both questions immediately."
      },
      {
        "q": "Do clubs affect my grades?",
        "a": "They do not count toward your GPA. But they eat time exactly during exam weeks, so if your Korean is still weak in your first semester, pick a light club or wait until the second."
      }
    ]
  },
  "thi-giua-ky-o-han-quoc": {
    "title": "Midterms in Korea: schedule, exam formats and how grading works",
    "description": "Midterms usually fall in weeks 7-8 and finals in weeks 15-16. Exams can be multiple choice, essays or presentations, and many courses are graded on a curve.",
    "sections": [
      {
        "heading": "How do midterms and finals work in Korea?",
        "paragraphs": [
          "Midterms usually fall in **weeks 7-8** of a 16-week semester, and finals in **weeks 15-16**. The format depends on the course: multiple choice, written essays, presentations or a take-home paper. Many courses grade on a **curve**, so your rank in class matters as much as your raw score."
        ]
      },
      {
        "heading": "The calendar: weeks 8 and 16",
        "paragraphs": [
          "Korea University's fall 2026 semester starts on 1 September, holds midterms on **20-26 October**, finals on **14-18 December**, and ends on 18 December, exactly week 16. That is the typical Korean university frame, not an exception.",
          "Each course sets its own date in the syllabus, and some exams are earlier or held in class. Do not book a flight home around weeks 7-8 or 15-16; cheap advance tickets tend to land in exam season.",
          "Before each exam period, libraries and 24-hour study cafes fill up. Korean students usually start focused revision **about two weeks before the exam**, as international students described to Korea.net."
        ]
      },
      {
        "heading": "Four common exam formats",
        "paragraphs": [
          "Not every course has a written exam. Ask the professor in week one so you know what you are preparing for."
        ],
        "items": [
          "**객관식 (multiple choice)** — large general courses; marks split evenly, one wrong answer costs a fixed share.",
          "**서술형 (written essay)** — major courses; argue a position, cite the theory from lectures, do not memorise paragraphs.",
          "**발표/과제 (presentation, term paper)** — replaces or adds to the exam; graded against a rubric handed out in advance.",
          "**Open-book or oral exam** — less common, but used in seminars and language courses; orals usually run a few minutes per student."
        ]
      },
      {
        "heading": "The scale is 4.5, not 4.0",
        "paragraphs": [
          "Korea University uses a **4.5** scale with A+ at 4.50, while Yonsei uses a **4.3** scale with A+ at 4.3. The same GPA therefore converts differently to a 4.0 system; do not compare the two schools directly.",
          "Most general courses are graded **on a curve**: at KU, A+ and A together can cover at most 35% of the class, A through B at most 70%, and at least 30% receive C or below. Your grade depends on the people sitting next to you.",
          "Some courses are graded absolutely, usually small classes or English-taught seminars. The syllabus states which system applies, and that matters more than the course title.",
          "Academic warning: KU issues one when your semester GPA falls below **1.75**, and three consecutive warnings remove you from the student register. Study in Korea's guidebook puts the common threshold at 1.5-2.0 out of 4.5 depending on the school."
        ],
        "table": {
          "head": [
            "Item",
            "Korea University",
            "Yonsei"
          ],
          "rows": [
            [
              "Scale",
              "4.5",
              "4.3"
            ],
            [
              "A+ points",
              "4.50",
              "4.3"
            ],
            [
              "Maximum A+/A share (general courses)",
              "35%",
              "—"
            ],
            [
              "Academic warning threshold",
              "GPA below 1.75",
              "—"
            ]
          ]
        }
      },
      {
        "heading": "How to revise in the last ten days",
        "paragraphs": [
          "Start from the **syllabus and your lecture notes**, not from the textbook. Korean professors tend to examine what they emphasised in class; your notes are the revision outline.",
          "Ask seniors in your club or cohort chat for **족보** (past exams). Do not memorise the answers; use them to learn the question types and to practise timing.",
          "Study in groups of three or four and have each person teach one chapter back. It works especially well for essay exams because it forces you to say the argument out loud. And sleep: a long written exam does not forgive an all-nighter."
        ]
      },
      {
        "heading": "Mistakes that cost easy points",
        "paragraphs": [
          "These are more common than you think, and all of them are fixable from week one. Run through the list before every exam period."
        ],
        "items": [
          "Not reading the syllabus, so you never learn how much the exam is worth.",
          "Missing more classes than the allowed limit; many courses deduct attendance marks before grading.",
          "Submitting a few minutes late because the portal closes on time.",
          "Copying sources without citation and being flagged for plagiarism.",
          "Never asking the professor about the exam scope, even though office hours are open to the class."
        ]
      }
    ],
    "faq": [
      {
        "q": "Are midterms mandatory?",
        "a": "It depends on the course. Most general courses have one, but some only hold a final or replace it with a term paper. The syllabus is the only reliable source; do not trust last year's cohort, because the professor can change the assessment."
      },
      {
        "q": "How hard is an A+ at a Korean university?",
        "a": "Hard because of the curve cap, not because the paper is impossible. At KU, A+ and A together cover at most 35% of a general course, so you need to be in the leading group. Small classes and absolute grading are easier."
      },
      {
        "q": "Can I bring notes into the exam?",
        "a": "Only when the syllabus says open-book. The default is no, not even one sheet. If it is unclear, ask a week ahead; bringing unauthorised material is the most serious mistake on the list."
      }
    ]
  },
  "hoc-bong-hyundai-cmk": {
    "title": "Hyundai Chung Mong-Koo Scholarship: eligibility, benefits, how to apply",
    "description": "Full tuition plus 1.2 million won a month for master's and doctoral students from eight ASEAN countries, Vietnam included. Eligibility and how to apply.",
    "sections": [
      {
        "heading": "What is the Hyundai Chung Mong-Koo scholarship?",
        "paragraphs": [
          "It is a master's and doctoral scholarship from the **Hyundai Motor Chung Mong-Koo Foundation** for citizens of **eight ASEAN countries**, Vietnam included. You must first be admitted to a partner Korean university, and the university then nominates you to the foundation.",
          "Unlike GKS, which the government runs, you do not apply to the state: your file goes through the international office or department of the university you will attend, and the foundation makes the final selection each semester."
        ]
      },
      {
        "heading": "Who can apply?",
        "paragraphs": [
          "The foundation's baseline rules: citizenship of Vietnam, Indonesia, Malaysia, the Philippines, Thailand, Laos, Myanmar or Cambodia; a master's or doctoral place at a partner university; and no GKS award at the same time.",
          "Seoul National University's call for the second semester of 2026 widens the nationality list to several more Asian and African countries but **narrows the fields**: that round accepted only **Korean language and Korean studies** applicants."
        ],
        "items": [
          "Admitted to, or in the first year of, a master's or doctoral programme at a partner university.",
          "Nationality on the programme list, with no second citizenship that disqualifies you.",
          "No concurrent GKS scholarship.",
          "The university's language threshold: Korean-taught programmes usually ask for TOPIK 4, English-taught ones accept IELTS or TOEFL."
        ]
      },
      {
        "heading": "How much does it pay?",
        "paragraphs": [
          "The figures below come from the SNU call for the second semester of 2026 and apply to new scholars. It is one of the widest graduate packages open to Vietnamese students.",
          "The **1.2 million won a month** is a study allowance, paid monthly and reviewed every semester against your grades."
        ],
        "table": {
          "head": [
            "Item",
            "Amount (2026)"
          ],
          "rows": [
            [
              "Tuition",
              "100% waived for the study period"
            ],
            [
              "Study allowance",
              "1,200,000 won per month"
            ],
            [
              "Settlement grant",
              "2,500,000 won, once at the start"
            ],
            [
              "Graduation grant",
              "1,000,000 won, once"
            ],
            [
              "International conferences",
              "Travel costs when you present a paper"
            ],
            [
              "Maximum duration",
              "Master's 4 semesters, PhD 8, combined 10"
            ]
          ]
        }
      },
      {
        "heading": "Which fields qualify?",
        "paragraphs": [
          "The foundation's official page lists four groups: **business and economics, future-industry STEM, Korean language and Korean studies, and public policy**.",
          "From the 2026 academic year the foundation changed the cycle: one call a year in autumn instead of two, with fewer fields. Korean media report that business is no longer accepted, that Korean language and Korean studies are limited to SNU, Korea, Yonsei and Hanyang, and that foreign public officials studying policy apply through the KDI School."
        ]
      },
      {
        "heading": "How and when to apply",
        "paragraphs": [
          "Two steps: get admitted, then submit the scholarship file to your department and again on the foundation's site. The university screens and ranks candidates and sends a nomination list; the foundation decides and **may select nobody**.",
          "A real 2026 deadline: SNU's electrical and computer engineering department took files until **11:00 on 6 July 2026**, with two places. Each university sets its own date, usually six to eight weeks before term, so ask the international office as soon as your admission letter arrives."
        ],
        "items": [
          "The foundation's application form.",
          "Transcripts and completed degree certificates.",
          "A Korean or English test score that matches the programme.",
          "A study plan and references, as the university requires."
        ]
      },
      {
        "heading": "How competitive is it, and is there an undergraduate track?",
        "paragraphs": [
          "Places are few: the programme selected **13 graduate scholars in 2025**, with one or two per department. Grades, a clear research plan and field fit decide the outcome, not Korean fluency alone.",
          "There is also a **one-year undergraduate visiting track** for Indonesia and Vietnam, nominated by the student's home university; the September 2026 round took 31 students. A Korean-teacher track adds six months at Yonsei."
        ]
      }
    ],
    "faq": [
      {
        "q": "Do I need TOPIK?",
        "a": "The foundation sets no TOPIK level of its own. The requirement comes from the university: Korean-taught programmes usually ask for **TOPIK 4**, English-taught ones accept IELTS or TOEFL. You can apply without Korean if your field is taught in English."
      },
      {
        "q": "Can I apply while holding GKS?",
        "a": "No. The foundation excludes current GKS scholars, and a duplicate application is rejected."
      },
      {
        "q": "Can I apply online by myself?",
        "a": "No. A partner university has to nominate you. You submit to the department or international office first, then file on the foundation's site as the university instructs."
      }
    ]
  },
  "hoc-bong-fglp-gyeongsang": {
    "title": "FGLP scholarship at Gyeongsang National University: eligibility and how to apply",
    "description": "Gyeongsang National University's FGLP pays 24 million won over two years of a master's and accepts TOPIK 3 or IELTS 5.5. The deadline is usually in March.",
    "sections": [
      {
        "heading": "What is the FGLP scholarship?",
        "paragraphs": [
          "FGLP (Future Global Leaders Program) is a scholarship **run by Gyeongsang National University itself**, not a government award. It funds a **master's degree or a combined master's and PhD**, pays **24,000,000 won over two years** (about US$16,400), and starts in September.",
          "Because the university funds it, you apply straight to its international office by email, not through an embassy and not through the GKS system."
        ]
      },
      {
        "heading": "Who can apply",
        "paragraphs": [
          "Three groups of rules decide the outcome: nationality, academic record and language. The university screens against these thresholds before sending files to the department for scoring.",
          "Nationality matters: **the applicant and both parents must be non-Korean**. Any Korean citizenship in the file fails the first round."
        ],
        "items": [
          "A completed bachelor's degree, or the certificate submitted before 31 August of the entry year.",
          "A GPA of at least one of: 2.64/4.0; 2.80/4.3; 2.91/4.5; 3.23/5.0, or top 20% of the class / above the 80th percentile.",
          "A language certificate issued after 1 September 2024: TOPIK 3, IELTS 5.5, TOEFL iBT 71 (PBT 530, CBT 197), CEFR B2 or TEPS 600 (New TEPS 327).",
          "Physical and mental health sufficient to study in Korea."
        ]
      },
      {
        "heading": "What the award covers",
        "paragraphs": [
          "The published figure is **24 million won over two years**, which across four semesters is roughly 6 million won per semester. The university's notice does not split tuition from living costs, so do not assume it is a full ride.",
          "Compared with government scholarships FGLP is much smaller, but **easier to win**: the quota is wide (the 2025 round listed up to 100 places), few applicants know about it, and selection is a document review rather than a national exam."
        ],
        "table": {
          "head": [
            "Item",
            "Details"
          ],
          "rows": [
            [
              "Value",
              "24,000,000 won over 2 years"
            ],
            [
              "Degree",
              "Master's, or combined master's and PhD"
            ],
            [
              "Intake",
              "September, autumn term"
            ],
            [
              "Quota",
              "Up to 100 places in the 2025 round"
            ],
            [
              "Fields",
              "24–29 departments: natural sciences, social sciences and humanities, veterinary medicine, engineering"
            ],
            [
              "Campus",
              "Jinju, Gyeongnam province"
            ]
          ]
        }
      },
      {
        "heading": "How applicants are scored",
        "paragraphs": [
          "The department scores three items: **study and research plan 40%**, **language ability 20%**, **undergraduate grades 40%**. There is no written exam.",
          "Because 40% sits in the research plan, a document that states a clear research question, method and reason for choosing that department is worth more than a few tenths of a GPA point."
        ]
      },
      {
        "heading": "Documents and how to submit",
        "paragraphs": [
          "The file combines the university's own forms with academic records, all in Korean or English (anything else needs a certified translation). Send it as **PDF by email to oiec@gnu.ac.kr**; postal delivery is not used.",
          "The 2026 deadline was **27 March 2026**, the 2025 deadline 31 March 2025: one round a year, closing in late March for a September start."
        ],
        "items": [
          "Application form, self-introduction and personal statement.",
          "Study and research plan.",
          "Consent for personal data processing and the university questionnaire.",
          "Bachelor's diploma or expected-graduation certificate, plus transcripts.",
          "A language certificate valid under the round's cut-off date.",
          "Proof of nationality for the applicant and both parents, plus a family relationship certificate."
        ]
      },
      {
        "heading": "Who should target this award?",
        "paragraphs": [
          "FGLP suits someone **who already holds a bachelor's degree, has a decent GPA and only TOPIK 3 or IELTS 5.5**, and wants a cheap master's at a national university outside Seoul. Jinju is a small city, so rent and food cost far less than in Seoul.",
          "The weak points: the amount is fixed and does not automatically cover everything, and the university is not in Korea's top tier. If the goal is an affordable degree with a Korean-language environment, it is worth a try; if you need a prestige name, aim at GKS or a top-university award."
        ]
      }
    ],
    "faq": [
      {
        "q": "Can I apply without TOPIK?",
        "a": "Yes, if your department runs an English Track and you hold **IELTS 5.5** or **TOEFL iBT 71** issued after 1 September 2024. Korean-taught departments still require TOPIK 3."
      },
      {
        "q": "Is FGLP a full scholarship?",
        "a": "No. It is **24 million won over two years**, and the notice does not separate tuition from living costs. Budget the gap yourself and ask the department about extra support."
      },
      {
        "q": "Where do I apply, and does it go through the embassy?",
        "a": "Not through the embassy. Send the PDF file directly to the university's Office of International Affairs at **oiec@gnu.ac.kr** before the annual deadline, usually late March."
      }
    ]
  },
};

export const blogPostEnBySlug = (slug: string): BlogPostEn | undefined => BLOG_POSTS_EN[slug];
