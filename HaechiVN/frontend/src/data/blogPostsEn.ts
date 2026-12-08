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
};

export const blogPostEnBySlug = (slug: string): BlogPostEn | undefined => BLOG_POSTS_EN[slug];
