export type ServiceItem = {
  id: string;
  categoryId: string;
  title: string;
  shortDesc: string;
  desc: string;
  fullDescription: string;
  cases?: { title: string; desc: string }[];
  requirements?: {
    title: string;
    items: string[];
    image?: string;
  };
  documents?: {
    category: string;
    items: string[];
  }[];
};

export const content = {
  "en": {
    "nav": {
      "home": "Home",
      "about": "About Us",
      "services": "Practice Areas",
      "cases": "Success Cases",
      "contact": "Contact"
    },
    "hero": {
      "title": "Davidson Immigration Law",
      "subtitle": "Exclusive Practice in U.S. Immigration and Nationality Law.",
      "cta": "Schedule a Free Strategy Consultation"
    },
    "about": {
      "title": "Meet John Davidson",
      "lawyerName": "John Davidson",
      "lawyerTitle": "Founder & Attorney",
      "lawyerDesc": "I don't just process forms; I masterfully present targeted legal arguments to the court or officer on your behalf. With 30 years of legal experience, I have dedicated my practice exclusively to U.S. Immigration and Nationality Law. My approach is simple: direct communication, meticulous preparation, and relentless advocacy. When you hire Davidson Immigration Law, you work with an attorney and an experienced paralegal. I understand that behind every case is a person's life, family, and future. Whether you are facing a complex deportation proceeding, seeking asylum, or navigating the intricate marriage green card process, I bring courtroom experience and strategic insight to fight for your right to remain in the United States. Some immigration attorneys have limited English proficiency. Remember, Attorney Davidson will do everything in his power to defend your rights."
    },
    "firmProfile": {
      "title": "A Personal Approach to Immigration",
      "subtitle": "Direct Attorney Access & Strategic Advocacy",
      "desc1": "Located in Los Angeles, CA, my firm is built on the belief that complex immigration cases require personalized attention, not a factory-line approach. I intentionally limit my caseload so that I can personally oversee every strategy, review every document, and make sure every client is prepared for their interviews or court hearings.",
      "desc2": "My practice focuses heavily on the most challenging areas of immigration law: Asylum, Deportation Defense, Complex Marriage Green Cards, and Federal Mandamus Lawsuits. I frequently take on cases that have been previously denied or mishandled, working to correct the record and secure positive outcomes.",
      "desc3": "Communication is the cornerstone of my practice. You will never be left wondering about the status of your case. My team and I ensure that your questions are answered promptly, your calls are returned, and you are fully prepared for every step of the legal process."
    },
    "services": {
      "title": "Core Practice Areas",
      "categories": [
        {
          "id": "asylum",
          "title": "Asylum",
          "desc": "Whether you are filing affirmatively with USCIS or defending against deportation in Immigration Court, we build compelling cases based on meticulous country condition research and detailed personal declarations.",
          "features": ["Affirmative Asylum (USCIS)", "Defensive Asylum (Court)", "Work Authorization (EAD)", "Appeals (BIA)"]
        },
        {
          "id": "marriage",
          "title": "Marriage",
          "desc": "We handle everything from straightforward Adjustment of Status to complex cases involving prior overstays, unauthorized employment, or Stokes interviews. We focus on building an undeniable portfolio of evidence to prove the bona fide nature of your marriage.",
          "features": ["Adjustment of Status (I-485)", "Stokes Interview Preparation", "I-601/I-601A Hardship Waivers", "Consular Processing"]
        },
        {
          "id": "family-immigration",
          "title": "Family Immigration for U.S. Citizens and Green Card Holders",
          "desc": "Navigating the Visa Bulletin and consular processing for U.S. citizens and Permanent Residents sponsoring parents, children, and siblings.",
          "features": ["Spouse", "Parents", "Children under 21"]
        },
        {
          "id": "student-status",
          "title": "Student Status Conversion",
          "desc": "Strategic guidance for F-1 students who have fallen out of status, and individuals needing to transition between non-immigrant visa categories while maintaining lawful presence.",
          "features": ["F-1 Reinstatement", "Change of Status", "Status Transitions"]
        },
        {
          "id": "tourist-visas",
          "title": "Tourist Visas",
          "desc": "Assistance with B1/B2 visitor visas, extensions of stay, and changes of status for individuals visiting the United States for business or pleasure.",
          "features": ["B1/B2 Applications", "Extensions of Stay", "Change of Status"]
        },
        {
          "id": "other-practice-areas",
          "title": "Other Practice Areas",
          "desc": "We also provide experienced representation in specialized areas of immigration law, including minor protection and complex case responses.",
          "features": ["Green Card Renewal", "Minor Protection Immigration", "RFE & NOID Responses", "Motions to Reopen"]
        }
      ],
      "items": [
        {
          "id": "affirmative-asylum",
          "categoryId": "asylum",
          "title": "Affirmative & Defensive Asylum",
          "shortDesc": "Applying directly with USCIS or in Court",
          "desc": "For individuals seeking protection from persecution.",
          "fullDescription": "Applying for asylum in the United States is an extremely complex and challenging legal process. It requires the applicant not only to have a clear and accurate memory of past experiences but also to prove through substantial evidence and rigorous legal argumentation that they meet the definition of a \"refugee\" under U.S. immigration law. The legal team at Davidson Immigration Law has extensive practical experience in handling a wide variety of complex asylum cases.\n\nOur Professional Advantage and Commitment\nFor over 30 years, we have deeply understood that behind every asylum case lies the hope and future of a family. We do not use an assembly-line approach; instead, an experienced attorney personally delves into your story. We focus on uncovering the core details of your case, combining them with the latest Country Conditions Reports and relevant case law to tailor the strongest possible legal strategy for you.\n\nWe are committed to providing you with comprehensive legal support. From the initial case evaluation, drafting and refining your personal declaration, to gathering and translating evidence, and conducting multiple rounds of mock interviews before the actual interview, we are with you every step of the way. We understand the immense psychological pressure an asylum interview places on an applicant. Therefore, we provide not only legal guidance but also psychological preparation, ensuring that you can present your experiences confidently, coherently, and authentically before the Asylum Officer.\n\nAsylum Application Process and Challenges\nAffirmative Asylum involves the applicant proactively submitting Form I-589 to U.S. Citizenship and Immigration Services (USCIS). The entire process includes submitting the application, attending a biometrics appointment, waiting for an interview notice, attending the asylum interview, and waiting for the final decision. If the application is not approved at the interview stage, the case is typically referred to Immigration Court, entering the Defensive Asylum process.\n\nThroughout this process, the greatest challenge often lies in proving a \"well-founded fear\" and establishing the applicant's \"credibility.\" Any inconsistencies in statements, confusion in the timeline, or lack of reasonable explanations can lead to the case being denied. Therefore, meticulous preparation under the guidance of an experienced immigration attorney is the key to a successful case.",
          "requirements": {
            "title": "Core Requirements & Eligibility Standards",
            "items": [
              "One-Year Filing Deadline: Under U.S. immigration law, an applicant must generally file for asylum within one year of the date of their last arrival in the United States. If filed after one year, the applicant must demonstrate \"changed circumstances\" or \"extraordinary circumstances\" that caused the delay; otherwise, the application will be denied.",
              "Protected Grounds: The applicant must prove that the persecution they suffered, or their well-founded fear of future persecution, is based on one of five statutory grounds: Race, Religion, Nationality, Membership in a Particular Social Group, or Political Opinion.",
              "Severity of Persecution: \"Persecution\" is not limited to physical harm; it can also include severe mental torture, unlawful prolonged detention, severe economic deprivation, etc. The applicant must demonstrate that the treatment they endured reached the level of severity legally defined as \"persecution,\" rather than just generalized discrimination or harassment.",
              "Government Involvement or Inaction: The applicant must prove that the persecution was inflicted by the government of their home country, or by non-governmental organizations or individuals that the government is \"unable or unwilling\" to control.",
              "Burden of Proof and Credibility: The applicant bears the burden of proving their eligibility for asylum. While in some cases, an applicant's coherent, detailed, and credible testimony alone may be sufficient for approval, providing strong objective evidence (such as medical records, police reports, witness testimonies, country conditions reports, etc.) will significantly increase the chances of success."
            ]
          },
          "cases": [
            {
              "title": "Asylum Granted Based on Political Opinion",
              "desc": "We represented an individual seeking asylum due to political persecution. By providing detailed country conditions reports and relevant testimony, the application was approved at the affirmative interview stage."
            },
            {
              "title": "Addressing the One-Year Filing Deadline",
              "desc": "A client applied for asylum after living in the U.S. for several years. We presented evidence of 'changed circumstances' in their home country, which allowed the application to proceed and ultimately be granted."
            }
          ]
        },
        {
          "id": "marriage-aos",
          "categoryId": "marriage",
          "title": "Marriage Green Cards",
          "shortDesc": "For spouses of U.S. Citizens or LPRs",
          "desc": "Comprehensive I-130 & I-485 application representation.",
          "fullDescription": "Under U.S. federal law, U.S. citizens and Lawful Permanent Residents (green card holders) can, under specific circumstances, petition for their spouses to obtain permanent resident status. The legal team at Davidson Immigration Law has over 30 years of experience in immigration law and can help you navigate the complex rules and detailed procedures involved in family-based immigration applications. Headquartered in Arcadia, California, our firm serves clients in the Greater Los Angeles area, Southern California, nationwide, and globally.\n\nOur Deep Experience and Commitment to Customer Service\nReuniting families through our family immigration services is a vital aspect of the comprehensive immigration representation we provide at Davidson Immigration Law. For over three decades, we have focused exclusively on the practice of immigration law, earning an excellent reputation in the industry and the legal community as a preeminent immigration law firm. Our success stems from our high level of knowledge and skill, as well as our unwavering commitment to providing exceptional customer service.\n\nOur firm's exclusive focus on immigration law allows us to fully dedicate ourselves to meeting the immigration needs of every client. We possess extensive knowledge of immigration law and a thorough understanding of the complex rules and detailed procedures applicable to family immigration. We constantly stay abreast of the changes and nuances that affect this process. Furthermore, we are dedicated to providing the highest level of customer service, diligently answering client questions, resolving concerns, and maintaining continuous communication with each client throughout the entire process.",
          "requirements": {
            "title": "Core Requirements & Eligibility",
            "items": [
              "Legally Valid Marriage: You must have a legally valid marriage to a U.S. citizen or lawful permanent resident. This is more than just a marriage certificate; USCIS will strictly scrutinize the bona fide nature of the marriage to rule out fraudulent marriages entered into solely for the purpose of obtaining a green card.",
              "Evidence of a Bona Fide Marriage: You need to provide substantial and persuasive documentary evidence to prove your shared life. This includes, but is not limited to: joint bank accounts, joint residential leases or property deeds, joint auto or health insurance, utility bills showing the same address for both parties, joint travel records, and photographs with family and friends.",
              "Lawful Entry Record: Generally, the applicant must have been lawfully admitted or paroled into the United States (e.g., holding a B1/B2 tourist visa, F1 student visa, etc.). If you entered without inspection (EWI), you typically cannot adjust your status directly within the U.S. unless you qualify for certain specific waivers (such as Section 245(i) or an I-601A provisional waiver).",
              "Financial Sponsorship Requirements: Your U.S. citizen or green card holding spouse must act as your financial sponsor by submitting Form I-864, Affidavit of Support. The sponsor's income must meet or exceed 125% of the HHS Poverty Guidelines. If their income is insufficient, a qualifying joint sponsor may be used.",
              "No Major Criminal Records or Immigration Violations: Applicants must pass a background check. Certain serious criminal convictions or past immigration fraud can lead to the denial of a green card application. If you have such records, it is strongly recommended to consult with a professional attorney before applying to evaluate the possibility of a waiver."
            ]
          },
          "cases": [
            {
              "title": "AOS Approved Following Visa Overstay",
              "desc": "We assisted a client who had overstayed a visitor visa in applying for a green card based on marriage to a U.S. citizen. By carefully documenting the relationship and preparing the client for the interview, the application was approved without requiring a waiver."
            },
            {
              "title": "Navigating a Stokes Interview",
              "desc": "A couple sought our assistance after being scheduled for a Stokes interview following an initial interview. We helped them organize additional evidence and prepare for the separated interview process, resulting in the approval of their application."
            }
          ]
        },
        {
          "id": "family-petition",
          "categoryId": "family-immigration",
          "title": "Family-Based Petitions",
          "shortDesc": "Sponsoring family members for immigration",
          "desc": "Assistance with family preference categories and consular processing.",
          "fullDescription": "Under U.S. federal law, U.S. citizens and Lawful Permanent Residents (green card holders) can, under specific circumstances, petition for their family members to obtain permanent resident status. The legal team at Davidson Immigration Law has over 30 years of experience in immigration law and can help you navigate the complex rules and detailed procedures involved in family-based immigration applications.\n\nOur Deep Experience and Commitment to Customer Service\nReuniting families through our family immigration services is a vital aspect of the comprehensive immigration representation we provide. For over three decades, we have focused exclusively on the practice of immigration law, earning an excellent reputation in the industry and the legal community as a preeminent immigration law firm. Our success stems from our high level of knowledge and skill, as well as our unwavering commitment to providing exceptional customer service.\n\nOur firm's exclusive focus on immigration law allows us to fully dedicate ourselves to meeting the immigration needs of every client. We possess extensive knowledge of immigration law and a thorough understanding of the complex rules and detailed procedures applicable to family immigration. We constantly stay abreast of the changes and nuances that affect this process. Furthermore, we are dedicated to providing the highest level of customer service, diligently answering client questions, resolving concerns, and maintaining continuous communication with each client throughout the entire process.\n\nFamily Immigration Process\nThe process of applying for permanent resident status for a family member involves submitting multiple applications and forms to U.S. Citizenship and Immigration Services (USCIS). The applicable process varies depending on whether the family member is already in the United States or resides in another country. If there are issues such as criminal convictions, visa fraud, or misrepresentation, specific individuals may need to obtain a waiver of inadmissibility.\n\nBoth the sponsor and the beneficiary must complete specific steps and meet certain requirements. The sponsor must submit the petition along with supporting documents and make detailed commitments in the family member's application. The family member must undergo a complex vetting process, including security and background checks.\n\nFamily immigration is a significant process for everyone involved. Ensuring eligibility, completing the correct forms, and following all required procedures should be done with the assistance of an experienced immigration attorney. Davidson Immigration Law's years of immigration experience enable us to help clients navigate every aspect of the family immigration process, from determining a family member's eligibility to taking all necessary steps to ensure the family member obtains lawful resident status.",
          "requirements": {
            "title": "Family Immigration Eligibility & Core Requirements",
            "items": [
              "Immediate Relatives Category: If you are a U.S. citizen, your immediate relatives include your spouse, unmarried children under 21, and, if you are 21 or older, your parents. Immigrant visas for immediate relatives are not subject to annual numerical limits, meaning there is no waiting period for a visa number to become available.",
              "Family Preference Category: The family preference categories for U.S. citizens include married sons and daughters, unmarried sons and daughters 21 and older, and, if you are 21 or older, siblings. If you are a Lawful Permanent Resident (green card holder), you can only petition under the family preference category, and the only eligible family members are your spouse, unmarried children under 21, and unmarried sons and daughters 21 and older. Preference categories have annual visa limits and typically require waiting for a priority date to become current.",
              "Ineligible Relatives: U.S. citizens and Lawful Permanent Residents cannot sponsor other family members not listed above, such as grandparents, aunts, uncles, cousins, or in-laws.",
              "Financial Sponsorship Capacity: For both immediate relatives and preference categories, the U.S. sponsor must submit Form I-864, Affidavit of Support, demonstrating an income of at least 125% of the federal poverty guidelines to ensure the new immigrant will not become a public charge in the United States.",
              "Background and Security Checks: All beneficiaries must pass rigorous background investigations, medical examinations, and security clearances. Any records involving criminal offenses, communicable diseases, or past immigration violations can affect the final approval of the application."
            ]
          },
          "cases": [
            {
              "title": "Application of the Child Status Protection Act",
              "desc": "We assisted a family whose child turned 21 before their priority date became current. By applying the CSPA formula, we demonstrated that the child remained eligible to immigrate as a dependent."
            },
            {
              "title": "Addressing 221(g) Administrative Processing",
              "desc": "An immigrant visa application was delayed due to 221(g) administrative processing. We assisted the applicant in providing the requested information and following up with the consulate, leading to the issuance of the visa."
            }
          ]
        },
        {
          "id": "student-status-conversion",
          "categoryId": "student-status",
          "title": "Student Status Conversion & Reinstatement",
          "shortDesc": "Managing F-1 status transitions",
          "desc": "Guidance for changing visa categories or addressing status violations.",
          "fullDescription": "Navigating the complexities of U.S. non-immigrant visas requires careful planning and strict adherence to regulatory requirements. Whether you are looking to change from one non-immigrant visa category to another (e.g., from a B-2 visitor to an F-1 student) or need to address a status violation, the legal team at Davidson Immigration Law provides strategic guidance to help you maintain your lawful presence in the United States.\n\nStrategic Planning for Status Changes\nChanging your non-immigrant status involves more than just filling out a form. It requires demonstrating that you have maintained your current status, that you meet all the eligibility criteria for the new status, and that you do not have preconceived immigrant intent (for most non-immigrant categories). We assist clients in preparing and filing comprehensive change of status applications, ensuring that all necessary documentation is included to support the request.\n\nAddressing Status Violations and Reinstatement\nFor individuals who have fallen out of status, such as F-1 students who have dropped below a full course of study or failed to extend their I-20, the situation can be stressful. We evaluate the possibility of filing for Reinstatement of Status. We help document the circumstances surrounding the status violation to demonstrate that it resulted from factors beyond the individual's control or that failure to reinstate would result in extreme hardship. Our goal is to work diligently to restore your lawful presence and protect your future in the United States.",
          "requirements": {
            "title": "Core Requirements & Eligibility",
            "items": [
              "Valid Current Status: Generally, you must be in valid non-immigrant status at the time you file the change of status application. If your status has already expired, you may not be eligible to change status within the U.S., with limited exceptions.",
              "Eligibility for New Status: You must meet all the specific requirements for the new visa category you are seeking. For example, changing to F-1 status requires an I-20 from a SEVP-certified school and proof of sufficient financial support.",
              "No Preconceived Intent: For many non-immigrant visas, you must prove that you did not have the intent to change your status or remain permanently in the U.S. at the time of your initial entry.",
              "Reinstatement Specifics (F-1): To qualify for F-1 reinstatement, you must establish that the violation of status resulted from circumstances beyond your control, that you are currently pursuing or intend to pursue a full course of study, and that you have not engaged in unauthorized employment."
            ]
          },
          "cases": [
            {
              "title": "Reinstatement of F-1 Student Status",
              "desc": "A student fell out of status due to medical circumstances that affected their enrollment. We assisted in compiling the necessary medical documentation to support a reinstatement application, which was approved by USCIS."
            },
            {
              "title": "Change of Status from B-2 to F-1",
              "desc": "We assisted an individual in changing their status from a visitor to a student. By providing documentation of their educational plans and financial support, the change of status was approved."
            }
          ]
        },
        {
          "id": "tourist-visas-ext",
          "categoryId": "tourist-visas",
          "title": "Tourist Visas (B1/B2)",
          "shortDesc": "Extensions and Changes of Status",
          "desc": "Assistance with B1/B2 visitor visas and extensions of stay.",
          "fullDescription": "Visiting the United States for business or pleasure requires a B1/B2 visa. While obtaining the initial visa is often straightforward, extending your stay or changing to another non-immigrant status can be complex. Davidson Immigration Law provides expert guidance to ensure you maintain lawful status during your visit.\n\nWe assist clients with filing timely extensions of stay, demonstrating that the extended visit is temporary and that the applicant has sufficient funds to support themselves without working illegally. We also help individuals transition from a tourist visa to other categories, such as student (F-1) or temporary worker visas, ensuring all regulatory requirements are met.",
          "requirements": {
            "title": "Core Requirements",
            "items": [
              "Valid Current Status: You must file for an extension or change of status before your current authorized stay expires.",
              "Temporary Intent: You must demonstrate that your extended stay is temporary and that you intend to return to your home country.",
              "Financial Support: You must provide evidence of sufficient funds to support yourself during your extended stay without unauthorized employment."
            ]
          }
        },
        {
          "id": "minor-protection",
          "categoryId": "other-practice-areas",
          "title": "Minor Protection Immigration",
          "shortDesc": "Special Immigrant Juvenile Status (SIJS)",
          "desc": "Legal protection for abused, abandoned, or neglected minors.",
          "fullDescription": "Special Immigrant Juvenile Status (SIJS) provides a pathway to lawful permanent residency for undocumented minors in the United States who have been abused, abandoned, or neglected by one or both parents. Davidson Immigration Law is dedicated to protecting vulnerable children and guiding them through this complex, multi-step process.\n\nObtaining SIJS involves proceedings in both state family or juvenile court and federal immigration agencies. We work closely with family law practitioners to secure the necessary state court predicate orders before filing the SIJS petition with USCIS. Our compassionate approach ensures that minors receive the legal protection and stability they deserve.",
          "requirements": {
            "title": "SIJS Eligibility",
            "items": [
              "Under 21 Years Old: The applicant must be under 21 years of age at the time of filing the SIJS petition.",
              "Unmarried: The applicant must remain unmarried throughout the entire process.",
              "State Court Order: A state juvenile or family court must declare the minor a dependent of the court or place them in the custody of a state agency or an individual appointed by the court.",
              "Reunification Not Viable: The state court must determine that reunification with one or both parents is not viable due to abuse, neglect, abandonment, or a similar basis under state law.",
              "Best Interests of the Child: The state court must determine that it is not in the minor's best interest to return to their home country."
            ]
          }
        },
        {
          "id": "rfe-noid-motions",
          "categoryId": "other-practice-areas",
          "title": "RFE, NOID & Motions to Reopen",
          "shortDesc": "Responding to complex USCIS challenges",
          "desc": "Strategic responses to Requests for Evidence, Notices of Intent to Deny, and Appeals.",
          "fullDescription": "Receiving a Request for Evidence (RFE) or a Notice of Intent to Deny (NOID) from USCIS can be incredibly stressful. These notices indicate that the government requires more information or intends to deny your application based on the current evidence. Davidson Immigration Law specializes in crafting comprehensive, persuasive responses to overcome these challenges.\n\nWe meticulously analyze the government's concerns, gather the necessary supporting documentation, and draft detailed legal briefs to address every point raised in the RFE or NOID. If your case has already been denied, we can evaluate the possibility of filing a Motion to Reopen or Reconsider, or pursuing an appeal with the Board of Immigration Appeals (BIA) or federal court.",
          "requirements": {
            "title": "Handling Complex Responses",
            "items": [
              "Timely Response: RFEs and NOIDs have strict deadlines. Failing to respond within the allotted time will result in an automatic denial.",
              "Comprehensive Evidence: The response must directly address the specific issues raised by USCIS with strong, relevant documentary evidence.",
              "Legal Argumentation: A well-drafted legal brief explaining how the evidence satisfies the statutory and regulatory requirements is crucial for a successful response.",
              "Motions to Reopen: Must be based on new, material facts that were not available at the time of the original decision."
            ]
          }
        }
      ]
    },
    "casesPage": {
      "title": "Success Cases",
      "subtitle": "Real stories of how we helped our clients achieve their American Dream.",
      "items": [
        {
          "id": "marriage-green-card-rfe",
          "title": "Marriage Green Card Approved After RFE",
          "category": "Family Immigration",
          "desc": "Jialin and Zeyu's marriage green card application was successfully approved after responding to a Request for Evidence (RFE).",
          "fullDesc": "Jialin, a U.S. citizen residing in California, decided to apply for a marriage green card for her husband, Zeyu. They initially thought submitting their marriage certificate, photos, and basic documents would be enough. However, shortly after filing, they received a Request for Evidence (RFE) from USCIS asking for further proof of a bona fide marriage.\n\nThe RFE made the couple extremely anxious. Due to their lack of experience, their initial submission lacked systematic evidence. For instance, their joint bank account records were insufficient, and proofs of cohabitation were scattered, failing to form a clear and cohesive picture of their genuine married life. They worried that a poor response could lead to severe delays or even a denial.\n\nThey sought help from Attorney John Davidson. Upon taking the case, Attorney Davidson carefully reviewed their initial submission and quickly identified the issue: it wasn't a lack of evidence, but a lack of systematic organization that prevented the immigration officer from seeing the relationship as genuine, stable, and ongoing.\n\nAttorney Davidson and his team guided the couple to systematically gather and categorize new evidence, including joint lease agreements, joint bank statements, insurance beneficiary documents, joint tax returns, daily life photos, travel records, chat logs, and affidavits from friends and family. Additionally, Attorney Davidson prepared a detailed legal brief to present their relationship timeline—from meeting and dating to marriage and cohabitation—in a clear, professional, and easily understandable manner.\n\nBeyond strengthening the documentation, Attorney Davidson conducted thorough interview preparation. He helped them organize their timeline, highlighted common questions asked by immigration officers, emphasized details that required consistent answers, and familiarized them with the interview process to alleviate their anxiety.\n\nAfter thorough preparation, they submitted the RFE response. The case proceeded smoothly, and Zeyu successfully obtained his permanent resident status. For Jialin and Zeyu, this approval meant they could finally plan their future in the U.S. with peace of mind. This case demonstrates that receiving an RFE for a marriage green card is not a failure; the key is having an experienced attorney to help prepare a complete, logical, and persuasive response."
        },
        {
          "id": "f1-status-adjustment",
          "title": "Successful Adjustment of Status from F-1 Student",
          "category": "Status Adjustment",
          "desc": "Siyu successfully obtained a marriage green card, transitioning from an F-1 student status.",
          "fullDesc": "Siyu had been studying in the U.S. on an F-1 student visa. She later married Haoran, a U.S. citizen, in California. They wanted to apply for a green card through marriage, but were anxious about potential complications involving her student status, entry records, academic history, and the status adjustment process, fearing that a small mistake could jeopardize the entire case.\n\nTheir anxiety was heightened because Siyu's immigration history was somewhat complex. She had experienced course schedule adjustments, school transfers, and minor gaps in her status documents. While these issues weren't necessarily insurmountable obstacles, any inconsistencies in the application forms, timelines, or supporting documents could trigger further scrutiny from USCIS.\n\nThey contacted Attorney John Davidson for assistance. During the initial consultation, rather than rushing to file, Attorney Davidson started with the fundamentals. He meticulously reviewed Siyu's entry records, I-20s, academic history, marriage documents, and evidence of their shared life. He determined that the main challenge wasn't her eligibility, but the need to clarify every detail and ensure absolute consistency throughout the application to avoid raising any suspicions.\n\nUnder Attorney Davidson's guidance, the couple systematically prepared their materials. He helped them verify all crucial dates—including entries, school enrollments, status extensions, their relationship timeline, engagement, and marriage—ensuring these aligned perfectly with the forms, supporting documents, and their future interview responses. He also helped them bolster their evidence of a bona fide marriage with joint leases, utility bills, joint accounts, travel records, holiday photos, and proof of interactions with family and friends.\n\nTo further secure the case, Attorney Davidson conducted targeted interview preparation, focusing on potential areas of concern. He coached them on how to naturally explain their relationship's progression, how to address her academic arrangements while on the F-1 visa, and how to answer questions about their daily life together. This preparation not only completed their application but also significantly boosted their confidence.\n\nThe case was submitted and processed smoothly. During the USCIS interview, the couple answered questions clearly and consistently. Ultimately, Siyu's I-485 adjustment of status application was approved, granting her U.S. permanent residency. For them, transitioning from initial anxiety to final stability was made possible by Attorney John Davidson's meticulous attention to detail and accurate application strategy."
        },
        {
          "id": "ice-detention-bond",
          "title": "Successful Immigration Bond Granted After ICE Detention",
          "category": "Detention Defense",
          "desc": "Wei was released on a $3,500 bond after being detained by ICE, thanks to Attorney John Davidson's defense.",
          "fullDesc": "Wei had lived in the U.S. for many years with his family in California. During a sudden enforcement operation, he was apprehended by ICE and placed in a detention center. The event was entirely unexpected, leaving his family completely unprepared. Wei's wife, struggling to care for their children while worrying about her husband's prolonged detention, was overwhelmed with anxiety.\n\nThe family initially didn't understand the immigration detention process. They didn't know if bail was possible, what documents to prepare, or how to convince a judge that Wei should be released. In this urgent and passive situation, they reached out to Attorney John Davidson.\n\nUpon taking the case, Attorney Davidson immediately gathered information about the reasons for Wei's detention, his entry and immigration background, his family situation, and any potential negative factors affecting bail. He went beyond surface-level details to analyze the judge's primary concerns: How can we prove Wei is neither a high flight risk nor a danger to the community? Focusing on these core issues, Attorney Davidson swiftly formulated a bond application strategy.\n\nDuring the preparation phase, Attorney Davidson guided the family in collecting and organizing a substantial amount of supporting evidence. This included proof of Wei's family ties, connections to U.S. citizen or lawful resident family members, proof of a fixed address, employment history, community support letters, reference letters from church or friends, sponsor identification documents, and statements detailing his family's reliance on him. Crucially, Attorney Davidson helped the family organize these materials into a logical, focused, and comprehensive package, rather than submitting them piecemeal to the court.\n\nOn the day of the bond hearing, Attorney Davidson clearly articulated to the immigration judge that Wei was not someone without roots in the U.S. He had clear family responsibilities, stable living arrangements, and strong support from his family and community. He further emphasized that if released, Wei would have a verified address and a clear plan for future court appearances, eliminating any risk of him evading the legal process. By focusing on \"the person,\" \"the family,\" \"responsibility,\" and \"supervisable stability,\" Attorney Davidson enabled the judge to see Wei's full circumstances, rather than judging him solely on the fact of his detention.\n\nFollowing the presentation and advocacy, the judge agreed to grant bail, setting the bond amount at $3,500. This outcome was a tremendous relief for the family. Wei was successfully released and returned home, no longer having to wait in a detention center as his case progressed. Instead, he could better prepare for his upcoming immigration court proceedings with the support of his family.\n\nThis case serves as an important reference for many families. Being detained by ICE does not mean all hope is lost. The key is taking the right legal steps promptly and having an attorney familiar with court procedures prepare a truly persuasive bond application. Attorney John Davidson's role in this case went beyond speaking in court; he helped the entire family navigate from chaos and panic to a viable legal path at the most critical moment."
        },
        {
          "id": "asylum-court-transfer",
          "title": "Asylum Strategy Realigned After Transfer to Immigration Court",
          "category": "Asylum & Court Proceedings",
          "desc": "Yutong continues to fight for her right to stay in the U.S. after her asylum case was transferred to immigration court.",
          "fullDesc": "After arriving in the U.S., Yutong submitted an affirmative asylum application. Initially, she believed her case was simply pending with USCIS, but she was later notified that her case had been transferred to immigration court. This news was a devastating blow. Unfamiliar with U.S. immigration procedures, her immediate reaction to \"going to court\" was fear, worrying that her case was on the verge of failure.\n\nIn reality, applicants like Yutong are not uncommon. Many feel helpless when their asylum cases are referred to immigration court due to language barriers, unfamiliarity with the process, incomplete documentation, or disorganized narratives. Yutong felt the same. She was unsure if her previous submission was sufficient, didn't know what to prepare for court, and had no idea how to clearly articulate her experiences.\n\nReferred by a friend, she found Attorney John Davidson. After thoroughly reviewing her case, Attorney Davidson first helped her calm down, clarifying that a transfer to court did not mean the end of her chances; rather, it required a more targeted and systematic preparation. He then began a comprehensive review of her initial application materials.\n\nAttorney Davidson identified several common issues in Yutong's original submission: her personal statement was incomplete, the timeline of crucial events was unclear, supporting documents lacked focus, and details that could bolster her credibility were not fully presented. These issues were fixable, but they needed to be addressed promptly within the court proceedings.\n\nWith Attorney Davidson's assistance, Yutong reorganized her timeline and narrative, supplemented her supporting documents, and articulated the key facts of her case much more clearly. Attorney Davidson also specifically explained the different stages of immigration court, including the master calendar hearing, evidence submission, and the focus of preparation for the individual hearing. This gave her a true understanding of the process, moving her beyond her initial fear of appearing in court.\n\nMore importantly, Attorney Davidson helped her prepare for her court testimony and cooperation. He advised her on which questions required honest and clear answers, which documents needed to be prepared in advance, and where she needed to ensure absolute consistency. Through this preparation, Yutong transitioned from feeling completely overwhelmed to gradually building confidence in facing her case.\n\nOnce a case enters court, the greatest risk is not the difficulty of the case itself, but the applicant missing crucial preparation time because they don't know what to do. Yutong's case illustrates that even after an asylum application is referred to court, seeking help from an experienced attorney to reorganize facts, strengthen evidence, and correctly understand the procedures can still provide a strong opportunity to fight for legal relief to remain in the United States."
        }
      ]
    },
    "contactPage": {
      "title": "Contact Us",
      "subtitle": "Get in touch with us for a free consultation. We are here to help you with your immigration needs.",
      "getInTouch": "Get In Touch",
      "office": "Office",
      "phone": "Phone",
      "email": "Email",
      "hours": "Business Hours",
      "monFri": "Mon - Fri",
      "monFriTime": "Contact by phone, appointment required",
      "weekend": "Weekend",
      "weekendTime": "10:00 AM - 5:00 PM (Phone only)",
      "sendMsg": "Send us a Message",
      "form": {
        "firstName": "First Name",
        "lastName": "Last Name",
        "email": "Email Address",
        "phone": "Phone Number",
        "message": "Your Message",
        "submit": "Send Message"
      }
    },
    "contact": {
      "title": "Contact Davidson Immigration",
      "intro1": "We strive to provide five-star service to every client, including maintaining close communication. Therefore, we have experienced paralegals acting as customer service to handle communication and promptly answer your questions.",
      "intro2": "Welcome to contact us using any of the methods below. Our customer service hours are Monday to Friday, 9:00 AM to 6:00 PM. You can also reach us by phone on Saturday and Sunday from 10:00 AM to 6:00 PM. If you need to contact us outside of working hours, please leave a message and our lawyer will reply as soon as they see it.",
      "phoneLabel": "Phone",
      "phone": "(626) 215-0049",
      "emailLabel": "Email",
      "email": "jdimmigrationlaw@gmail.com",
      "addressLabel": "Address",
      "address": "1108 S Baldwin Ave, Arcadia, CA 91010",
      "wechatLabel": "WeChat",
      "wechatId": "jdimmigration",
      "processTitle": "Our Working Process",
      "process": [
        { "title": "1. Schedule & Meet", "desc": "Contact us to schedule an initial consultation. We will meet to discuss your specific situation and goals." },
        { "title": "2. Strategy & Contract", "desc": "We formulate a tailored legal strategy, draft a clear contract, and agree on terms. Installment payment plans are available." },
        { "title": "3. Execution & Updates", "desc": "We diligently prepare and file your case. We strive to promptly answer all your messages and keep you updated every step of the way." },
        { "title": "4. Success & Follow-up", "desc": "We celebrate your success and provide guidance on your next steps as a U.S. resident or citizen." }
      ]
    },
    "footer": {
      "rights": "All rights reserved.",
      "about": "About Us",
      "privacy": "Privacy Policy",
      "terms": "Terms of Service",
      "coreServices": "Core Services",
      "contactUs": "Contact Us",
      "businessHours": "Business Hours",
      "monFri": "Mon - Fri",
      "monFriTime": "Contact by phone, appointment required",
      "weekend": "Weekend",
      "weekendTime": "10:00 AM - 5:00 PM (Phone only)",
      "desc": "DAVIDSON Immigration Law is located in Los Angeles, California, specializing in asylum, marriage green cards, immigration detention bail, and complex cases. Defending your rights in the U.S."
    }
  },
  "zh": {
    "nav": {
      "home": "首页",
      "about": "关于我们",
      "services": "业务领域",
      "cases": "成功案例",
      "contact": "联系我们"
    },
    "hero": {
      "title": "戴维森移民律师事务所",
      "subtitle": "专注美国移民与国籍法，提供严谨、专业的法律代理服务。",
      "cta": "安排一次免费策略咨询"
    },
    "about": {
      "title": "认识 John Davidson 律师",
      "lawyerName": "John Davidson",
      "lawyerTitle": "创始人 & 律师",
      "lawyerDesc": "我不只是处理表格，我巧妙地代表您向法庭或官员提交有针对性的法律陈述。凭借三十年的法律经验，我将全部执业精力倾注于美国移民与国籍法。我的工作方式很简单：直接沟通、严谨准备、全力辩护。当您选择戴维森移民律师事务所，您将与一位律师和一位经验丰富的律师助理合作。我深知每一个案件背后，都关系着一个人的生活、家庭和未来。无论您是面临复杂的递解出境程序、寻求政治庇护，还是处理棘手的婚姻绿卡问题，我都将运用法庭经验和战略眼光，为您争取留在美国的合法权利。有些移民律师英语水平有限。请记住，戴维森律师会竭尽全力维护您的权利。"
    },
    "firmProfile": {
      "title": "个性化的移民法律服务",
      "subtitle": "律师亲自办案，拒绝流水线作业",
      "desc1": "我的事务所位于加州洛杉矶。我始终认为，复杂的移民案件需要个性化的关注，而不是流水线式的处理。我刻意限制接案数量，以确保我能亲自监督每一个案件的策略，审查每一份文件，并确保每一位客户都为他们的面谈或法庭听证会做好准备。",
      "desc2": "我的执业重点是移民法中最具挑战性的领域：政治庇护、递解出境辩护、疑难婚姻绿卡以及联邦催办令诉讼。我经常接手那些曾被拒签或处理不当的案件，努力纠正错误记录并争取积极的结果。",
      "desc3": "沟通是我执业的基石。您永远不需要猜测您的案件进展到了哪一步。我和我的团队确保您的问题得到及时解答，您的电话得到回复，并让您对法律程序的每一步都做好充分准备。"
    },
    "services": {
      "title": "核心业务领域",
      "categories": [
        {
          "id": "asylum",
          "title": "庇护",
          "desc": "无论您是向移民局 (USCIS) 提交主动庇护，还是在移民法庭进行递解出境辩护，我们都会基于严谨的国家状况研究和详尽的个人声明，为您构建极具说服力的案件。",
          "features": ["主动庇护 (USCIS)", "防御性庇护 (法庭)", "工卡 (EAD) 申请", "上诉 (BIA)"]
        },
        {
          "id": "marriage",
          "title": "结婚",
          "desc": "我们处理从常规身份调整到涉及过往逾期居留、非法打工或斯托克斯 (Stokes) 隔离面谈的复杂案件。我们专注于构建无可辩驳的证据链，以证明您婚姻的真实性。",
          "features": ["I-485 境内身份调整", "斯托克斯 (Stokes) 面谈准备", "I-601/I-601A 困难豁免", "海外领事馆程序"]
        },
        {
          "id": "family-immigration",
          "title": "家庭美国公民和绿卡持有者移民",
          "desc": "协助美国公民和永久居民为其父母、子女和兄弟姐妹提供担保，专业处理签证排期表和海外领事馆程序。",
          "features": ["配偶", "父母", "小于21岁的子女"]
        },
        {
          "id": "student-status",
          "title": "学生身份转换",
          "desc": "为失去合法身份的 F-1 学生提供战略指导，并协助个人在保持合法居留的前提下，在不同的非移民签证类别之间进行转换。",
          "features": ["F-1 学生身份恢复", "身份转换", "非移民身份过渡"]
        },
        {
          "id": "tourist-visas",
          "title": "旅游签证",
          "desc": "协助办理 B1/B2 访客签证、延长停留期限以及为赴美商务或旅游的个人转换身份。",
          "features": ["B1/B2 签证申请", "停留期延长", "身份转换"]
        },
        {
          "id": "other-practice-areas",
          "title": "其他业务领域",
          "desc": "我们同样在以下专业的移民法律领域提供经验丰富的代理服务，包括未成年保护移民以及复杂的案件回复。",
          "features": ["绿卡更新", "未成年保护移民", "RFE & NOID 回复", "重新开案动议"]
        }
      ],
      "items": [
        {
          "id": "affirmative-asylum",
          "categoryId": "asylum",
          "title": "主动与防御性政治庇护",
          "shortDesc": "直接向移民局或在法庭申请",
          "desc": "为寻求免受迫害保护的个人提供法律代理。",
          "fullDescription": "在美国申请政治庇护是一个极其复杂且充满挑战的法律过程。它不仅要求申请人对过去的经历有清晰、准确的记忆，还需要通过大量的证据和严密的法律论证来证明其符合美国移民法对“难民”的定义。Davidson Immigration Law 的律师团队在处理各类复杂的庇护案件方面拥有丰富的实战经验。\n\n我们的专业优势与承诺\n三十多年来，我们深知每一个庇护案件背后都承载着一个家庭的希望和未来。我们不采用流水线式的办案模式，而是由经验丰富的律师亲自深入了解您的故事。我们专注于挖掘案件的核心细节，结合最新的国家状况报告和相关判例法，为您量身定制最强有力的法律策略。\n\n我们致力于为您提供全方位的法律支持。从最初的案情评估、个人声明的起草与反复打磨，到证据的收集与翻译，再到面谈前的多轮模拟演练，我们全程陪伴。我们深知庇护面谈对申请人的心理压力，因此我们不仅提供法律指导，更注重心理建设，确保您在庇护官员面前能够自信、连贯、真实地陈述您的经历。\n\n庇护申请流程与挑战\n主动庇护是指申请人主动向美国公民及移民服务局（USCIS）递交 I-589 表格。整个流程包括递交申请、打指纹、等待面谈通知、参加庇护面谈以及等待最终结果。如果在面谈阶段未能获批，案件通常会被转交至移民法庭，进入防御性庇护程序。\n\n在这个过程中，最大的挑战往往在于如何证明“合理的恐惧”以及如何建立申请人的“可信度”。任何陈述上的前后矛盾、时间线上的混乱，或是缺乏合理的解释，都可能导致案件被拒。因此，在有经验的移民律师指导下进行周密的准备，是案件成功的关键所在。",
          "requirements": {
            "title": "核心申请要求与资格标准",
            "items": [
              "一年期申请限制：根据美国移民法，申请人通常必须在最后一次抵达美国之日起的一年内提交庇护申请。如果超过一年，必须证明存在“情况发生变化”或“特殊情况”导致延迟申请，否则申请将被拒绝。",
              "受保护的理由：申请人必须证明其遭受的迫害或对未来迫害的恐惧，是基于以下五个法定理由之一：种族、宗教、国籍、特定社会群体成员身份或政治见解。",
              "迫害的严重性：“迫害”不仅限于身体上的伤害，还可以包括严重的精神折磨、非法的长期拘禁、严重的经济剥夺等。申请人必须证明其所遭受的对待达到了法律意义上“迫害”的严重程度，而不仅仅是普遍的歧视或骚扰。",
              "政府的参与或不作为：申请人必须证明迫害是由其母国政府实施的，或者是政府“无法或不愿”控制的非政府组织或个人实施的。",
              "举证责任与可信度：申请人承担着证明自己符合庇护资格的举证责任。虽然在某些情况下，仅凭申请人连贯、详细且可信的证词即可获批，但提供强有力的客观证据（如医疗记录、警方报告、证人证言、国家状况报告等）将极大地提高案件的成功率。"
            ]
          },
          "cases": [
            {
              "title": "基于政治见解的庇护获批",
              "desc": "我们代表了一位因政治迫害寻求庇护的个人。通过提供详细的国家状况报告和相关证词，该申请在主动庇护面谈阶段获得批准。"
            },
            {
              "title": "解决一年期申请限制",
              "desc": "一位客户在美国生活数年后申请庇护。我们提供了其母国“情况发生变化”的证据，使得申请得以继续进行并最终获批。"
            }
          ]
        },
        {
          "id": "marriage-aos",
          "categoryId": "marriage",
          "title": "婚姻绿卡",
          "shortDesc": "适用于美国公民或绿卡持有者的配偶",
          "desc": "I-130 & I-485 申请的全面法律代理。",
          "fullDescription": "根据美国联邦法律，美国公民和合法永久居民（绿卡持有人）在特定情况下可以为配偶申请美国的永久居民身份。Davidson Immigration Law 的律师团队拥有超过30年的移民法经验，可以帮助您应对复杂的规则和详细的流程，办理基于婚姻的移民申请。本所总部设在加利福尼亚州阿卡迪亚，为大洛杉矶地区和南加州、全美乃至全球的客户提供服务。\n\n我们的深入经验和客户服务承诺\n通过家庭移民服务让家庭团聚是我们 Davidson Immigration Law 提供全面移民服务的一个重要方面。三十多年来，我们专注于移民法的实践，作为卓越的移民律师事务所，在业界和法律界都拥有极佳的声誉。我们的成功源自于我们高水平的知识和技能以及我们对提供卓越客户服务的承诺。\n\n本所律师专注于移民法，使我们能够全力满足每位客户的移民需求。我们拥有丰富的移民法知识，对适用于家庭移民的复杂规则和详细流程有着透彻的了解。对于影响这一流程的变化和细微差别，我们始终保持关注。此外，我们致力于提供最高水平的客户服务，尽心尽力地回答客户疑问、解决客户疑虑，并在整个过程中与每位客户保持持续沟通。",
          "requirements": {
            "title": "核心申请要求",
            "items": [
              "合法婚姻关系：您必须与美国公民或合法永久居民存在法律上有效的婚姻关系。这不仅仅是一纸婚书，移民局会严格审查婚姻的真实性，以排除为了获取绿卡而进行的虚假婚姻。",
              "真实婚姻的证据：您需要提供大量且有说服力的书面证据来证明你们的共同生活。这包括但不限于：共同的银行账户、共同的房屋租赁合同或房产证、共同的汽车保险或医疗保险、显示双方地址一致的水电费账单、共同的旅行记录、以及与家人朋友的合影等。",
              "合法入境记录：通常情况下，申请人必须是合法入境或被假释进入美国（例如持有B1/B2旅游签证、F1学生签证等）。如果您是未经检查非法入境，通常无法直接在美国境内调整身份，除非您符合某些特定的豁免条件（如245(i)条款或I-601A豁免）。",
              "经济担保要求：您的美国公民或绿卡配偶必须作为您的经济担保人，提交 I-864 经济担保书。担保人的收入必须达到或超过联邦贫困线的125%。如果收入不足，可以寻找符合条件的联合担保人。",
              "无重大犯罪记录或移民违规：申请人需要通过背景调查。某些严重的刑事犯罪记录或过往的移民欺诈行为可能会导致绿卡申请被拒。如果您有此类记录，强烈建议在申请前咨询专业律师以评估豁免的可能性。"
            ]
          },
          "cases": [
            {
              "title": "签证逾期后的 AOS 获批",
              "desc": "我们协助一位旅游签证逾期的客户，基于与美国公民的婚姻申请绿卡。通过仔细记录婚姻关系并为客户进行面谈准备，该申请在无需豁免的情况下获得批准。"
            },
            {
              "title": "应对斯托克斯 (Stokes) 面谈",
              "desc": "一对夫妇在初次面谈后被安排进行斯托克斯面谈，随后寻求我们的协助。我们帮助他们整理了额外的证据，并为分开面谈流程做了充分准备，最终申请顺利获批。"
            }
          ]
        },
        {
          "id": "family-petition",
          "categoryId": "family-immigration",
          "title": "亲属移民申请",
          "shortDesc": "为家庭成员提供移民担保",
          "desc": "协助处理亲属优先类别和领事馆程序。",
          "fullDescription": "根据美国联邦法律，美国公民和合法永久居民（绿卡持有人）在特定情况下可以为家庭成员申请美国的永久居民身份。Davidson Immigration Law 的律师团队拥有超过30年的移民法经验，可以帮助您应对复杂的规则和详细的流程，办理基于家庭的移民申请。\n\n我们的深入经验和客户服务承诺\n通过家庭移民服务让家庭团聚是我们提供全面移民服务的一个重要方面。三十多年来，我们专注于移民法的实践，作为卓越的移民律师事务所，在业界和法律界都拥有极佳的声誉。我们的成功源自于我们高水平的知识和技能以及我们对提供卓越客户服务的承诺。\n\n本所律师专注于移民法，使我们能够全力满足每位客户的移民需求。我们拥有丰富的移民法知识，对适用于家庭移民的复杂规则和详细流程有着透彻的了解。对于影响这一流程的变化和细微差别，我们始终保持关注。此外，我们致力于提供最高水平的客户服务，尽心尽力地回答客户疑问、解决客户疑虑，并在整个过程中与每位客户保持持续沟通。\n\n家庭移民流程\n为家庭成员申请永久居民身份的过程涉及向美国公民及移民服务局（USCIS）提交多份申请和表格。根据家庭成员是已经在美国境内还是仍居住在其他国家，适用的流程有所不同。如果有刑事定罪、签证欺诈、虚假陈述等问题，特定的个人可能需要取得关于不可入境的豁免。\n\n担保人和受益人必须完成特定步骤并满足一定要求。担保人必须提交申请并附上证明文件，并在家庭成员的申请中做出详细承诺。家庭成员需要经过一个复杂的审查过程，包括安全和背景调查。\n\n家庭移民对每个参与的人来说都是一个重要的过程。确保资格、填写正确的表格和遵循所有要求的程序都应在有经验的移民律师的帮助下完成。Davidson Immigration Law 多年的移民经验使我们能够帮助客户完成家庭移民申请的各个方面，从确定家庭成员的资格到采取所有必要步骤以确保家庭成员获得合法居留身份。",
          "requirements": {
            "title": "家庭移民资格与核心要求",
            "items": [
              "直系亲属类别：如果您是美国公民，您的直系亲属包括您的配偶、未满21岁的未婚子女，以及如果您年满21岁，还包括您的父母。直系亲属的移民签证没有年度名额限制，无需等待排期。",
              "家庭优先类别：美国公民的家庭优先类别包括已婚的儿子和女儿、21岁及以上的未婚子女，以及如果您年满21岁，还包括兄弟姐妹。如果您是合法永久居民（绿卡持有者），您只能在家庭优先类别中申请，唯一符合条件的家庭成员是您的配偶、21岁以下的未婚子女，以及21岁以上的未婚儿子和女儿。优先类别每年有签证名额限制，通常需要等待漫长的排期。",
              "不可担保的亲属：美国公民和合法永久居民不能为其他未列出的家庭成员（如祖父母、叔叔阿姨、姑亲或堂兄弟姐妹）担保。",
              "经济担保能力：无论是直系亲属还是优先类别，美国担保人都必须提交 I-864 经济担保书，证明其收入达到联邦贫困线的125%以上，以确保新移民不会成为美国的公共负担。",
              "背景与安全审查：所有受益人都必须通过严格的背景调查、医疗体检和安全审查。任何涉及刑事犯罪、传染病或过往移民违规的记录都可能影响申请的最终批准。"
            ]
          },
          "cases": [
            {
              "title": "《儿童身份保护法》的应用",
              "desc": "我们协助了一个家庭，其子女在排期到来前年满 21 岁。通过应用 CSPA 公式，我们证明了该子女仍有资格作为受抚养人移民。"
            },
            {
              "title": "处理 221(g) 行政审查",
              "desc": "一份移民签证申请因 221(g) 行政审查而延误。我们协助申请人提供所需信息并与领事馆跟进，最终促成了签证的签发。"
            }
          ]
        },
        {
          "id": "student-status-conversion",
          "categoryId": "student-status",
          "title": "学生身份转换与恢复",
          "shortDesc": "管理 F-1 身份过渡",
          "desc": "为转换签证类别或处理身份违规提供指导。",
          "fullDescription": "应对美国非移民签证的复杂性需要周密的计划和严格遵守监管要求。无论您是希望从一种非移民签证类别转换为另一种（例如，从 B-2 访客转换为 F-1 学生），还是需要解决身份违规问题，Davidson Immigration Law 的律师团队都能提供战略指导，帮助您维持在美国的合法居留身份。\n\n身份转换的战略规划\n转换您的非移民身份不仅仅是填写一份表格。它需要证明您一直维持着当前的身份，您符合新身份的所有资格标准，并且您没有预谋的移民意图（对于大多数非移民类别而言）。我们协助客户准备和提交全面的身份转换申请，确保包含所有必要的文件以支持该请求。\n\n解决身份违规和恢复身份\n对于失去身份的个人，例如未能维持全日制学习或未能延长 I-20 的 F-1 学生，情况可能会非常有压力。我们会评估申请恢复身份的可能性。我们帮助记录导致身份违规的情况，以证明这是由当事人无法控制的因素造成的，或者未能恢复身份将导致极端困难。我们的目标是努力恢复您的合法身份，保护您在美国的未来。",
          "requirements": {
            "title": "核心申请要求",
            "items": [
              "当前身份有效：通常，在您提交身份转换申请时，您必须处于有效的非移民身份。如果您的身份已经过期，除了有限的例外情况，您可能没有资格在美国境内转换身份。",
              "符合新身份的资格：您必须满足您所寻求的新签证类别的所有具体要求。例如，转换为 F-1 身份需要获得 SEVP 认证学校的 I-20 表格以及充足的资金支持证明。",
              "无预谋意图：对于许多非移民签证，您必须证明在您最初入境时，您没有转换身份或永久留在美国的意图。",
              "恢复身份 (F-1) 的具体要求：要获得 F-1 恢复身份的资格，您必须证明违反身份是由于您无法控制的情况造成的，您目前正在追求或打算追求全日制学习，并且您没有从事未经授权的就业。"
            ]
          },
          "cases": [
            {
              "title": "F-1 学生身份恢复",
              "desc": "一名学生因影响其注册的医疗情况而失去身份。我们协助整理了必要的医疗文件以支持身份恢复申请，该申请获得了移民局的批准。"
            },
            {
              "title": "从 B-2 转换为 F-1 身份",
              "desc": "我们协助一位个人将其身份从访客转换为学生。通过提供其教育计划和资金支持的文件，身份转换申请获得了批准。"
            }
          ]
        },
        {
          "id": "tourist-visas-ext",
          "categoryId": "tourist-visas",
          "title": "旅游签证 (B1/B2)",
          "shortDesc": "停留期延长与身份转换",
          "desc": "协助办理 B1/B2 访客签证及延长停留期限。",
          "fullDescription": "赴美商务或旅游需要 B1/B2 签证。虽然获得初始签证通常比较直接，但延长停留期限或转换为其他非移民身份可能会很复杂。Davidson Immigration Law 提供专业指导，确保您在访问期间保持合法身份。\n\n我们协助客户及时提交延长停留期限的申请，证明延长的访问是暂时的，并且申请人有足够的资金在不非法工作的情况下维持生活。我们还帮助个人从旅游签证过渡到其他类别，如学生 (F-1) 或临时工作签证，确保满足所有监管要求。",
          "requirements": {
            "title": "核心要求",
            "items": [
              "当前身份有效：您必须在当前授权停留期届满前申请延期或转换身份。",
              "临时意图：您必须证明您延长的停留是暂时的，并且您打算返回母国。",
              "资金支持：您必须提供证据证明您有足够的资金在延长停留期间维持生活，而无需未经授权的就业。"
            ]
          }
        },
        {
          "id": "minor-protection",
          "categoryId": "other-practice-areas",
          "title": "未成年保护移民",
          "shortDesc": "特殊青少年移民身份 (SIJS)",
          "desc": "为遭受虐待、遗弃或忽视的未成年人提供法律保护。",
          "fullDescription": "特殊青少年移民身份 (SIJS) 为在美国境内遭受父母一方或双方虐待、遗弃或忽视的无证未成年人提供了一条获得合法永久居留权的途径。Davidson Immigration Law 致力于保护弱势儿童，并引导他们完成这一复杂的多步骤过程。\n\n获得 SIJS 涉及州家庭或青少年法院以及联邦移民机构的程序。我们与家庭法从业人员密切合作，在向 USCIS 提交 SIJS 申请之前获得必要的州法院判决。我们充满同情心的方法确保未成年人获得他们应得的法律保护和稳定。",
          "requirements": {
            "title": "SIJS 资格要求",
            "items": [
              "21 岁以下：申请人在提交 SIJS 申请时必须未满 21 岁。",
              "未婚：申请人在整个过程中必须保持未婚状态。",
              "州法院判决：州青少年或家庭法院必须宣布该未成年人为法院的受抚养人，或将其交由州机构或法院指定的个人监护。",
              "无法团聚：州法院必须确定，由于虐待、忽视、遗弃或州法律规定的类似原因，与父母一方或双方团聚是不可行的。",
              "符合儿童最大利益：州法院必须确定，让该未成年人返回其母国不符合其最大利益。"
            ]
          }
        },
        {
          "id": "rfe-noid-motions",
          "categoryId": "other-practice-areas",
          "title": "RFE, NOID & 重新开案",
          "shortDesc": "应对复杂的移民局挑战",
          "desc": "针对补充材料通知、拒绝意向通知和上诉的战略回复。",
          "fullDescription": "收到美国公民及移民服务局 (USCIS) 的补充材料通知 (RFE) 或拒绝意向通知 (NOID) 会让人感到极度压力。这些通知表明政府需要更多信息，或者打算基于现有证据拒绝您的申请。Davidson Immigration Law 专注于起草全面、有说服力的回复来克服这些挑战。\n\n我们仔细分析政府的疑虑，收集必要的支持文件，并起草详细的法律简报以解决 RFE 或 NOID 中提出的每一点。如果您的案件已经被拒绝，我们可以评估提交重新开案或重新考虑动议的可能性，或者向移民上诉委员会 (BIA) 或联邦法院提起上诉。",
          "requirements": {
            "title": "处理复杂回复",
            "items": [
              "及时回复：RFE 和 NOID 有严格的截止日期。未能在规定时间内回复将导致自动拒绝。",
              "全面的证据：回复必须用强有力、相关的书面证据直接解决 USCIS 提出的具体问题。",
              "法律论证：一份起草良好的法律简报，解释证据如何满足法定和监管要求，对于成功的回复至关重要。",
              "重新开案动议：必须基于在最初做出决定时无法获得的新事实和重要事实。"
            ]
          }
        }
      ]
    },
    "casesPage": {
      "title": "成功案例",
      "subtitle": "我们协助客户实现移民目标的真实案例。",
      "items": [
        {
          "id": "marriage-green-card-rfe",
          "title": "婚姻绿卡收到补件通知后成功获批",
          "category": "亲属移民",
          "desc": "王佳琳与刘泽宇的婚姻绿卡申请在收到补件通知（RFE）后顺利通过。",
          "fullDesc": "王佳琳是居住在加州的美国公民。她与丈夫刘泽宇结婚后，决定为丈夫申请婚姻绿卡。原本他们以为只要递交结婚证、照片和一些基本资料就可以顺利办理，但没想到案件提交后不久，移民局发来了一份补件通知（RFE），要求他们进一步证明婚姻关系的真实性。\n\n这份补件通知让夫妻二人一下子紧张起来。因为他们之前准备材料时经验不足，虽然也提交了一些照片和基础文件，但很多关键证据并没有整理完整。例如，共同银行账户使用记录不够充分，共同居住证明也比较零散，能够显示两人真实婚姻生活的文件没有形成一个清楚有力的整体。夫妻二人担心，如果回复不好，案件不仅会被拖延，甚至还有可能被拒绝。\n\n在这种情况下，他们找到了 John Davidson 律师。John Davidson 律师在接手案件后，首先仔细审查了他们之前提交的整套申请材料，并很快指出问题所在：不是完全没有证据，而是证据缺少系统性，无法让移民官一眼看清楚这段婚姻关系是真实、稳定、持续发展的。\n\n随后，John Davidson 律师带领团队帮助他们重新整理整份案件材料。他指导夫妻二人补充并分类准备了共同居住证明、联合银行文件、保险受益人资料、共同报税文件、日常家庭照片、旅行记录、聊天记录截屏，以及来自亲友的支持信。同时，John Davidson 律师还专门准备了一份书面法律说明，把两人的相识、交往、结婚和婚后共同生活过程，用清楚、专业且容易被理解的方式呈现出来。\n\n除了文件方面的加强，John Davidson 律师还为两人做了详细的面谈准备。他帮助他们梳理重要时间线，提醒他们哪些问题是移民官常问的，哪些细节一定要回答一致，并让他们提前熟悉面谈流程，减轻紧张情绪。\n\n在充分准备之后，他们顺利提交了补件材料。最终，案件顺利推进，刘泽宇成功获得永久居民身份。对于王佳琳和刘泽宇来说，这不仅仅是一份批准，更代表他们终于可以安心地在美国规划未来生活。这个案件也说明，婚姻绿卡遇到补件并不等于失败，关键在于是否有专业律师帮助把材料做得完整、有逻辑、有说服力。"
        },
        {
          "id": "f1-status-adjustment",
          "title": "留学生结婚后申请身份调整成功",
          "category": "身份调整",
          "desc": "陈思雨从 F-1 学生身份顺利获得婚姻绿卡。",
          "fullDesc": "陈思雨来到美国后一直持 F-1 学生身份读书。后来，她与美国公民李浩然在加州登记结婚。结婚后，两人希望通过婚姻申请绿卡，但因为涉及学生身份、入境记录、学习经历和今后的身份转换问题，他们心里一直没有底，担心一个小错误就会影响整个案件。\n\n尤其让他们不安的是，陈思雨的身份经历并不是特别简单。她曾经历过不同阶段的课程安排调整，也有过学校转换和身份文件衔接上的细节问题。虽然整体情况并不一定构成严重障碍，但如果在申请表格、时间线或 supporting documents 上出现前后不一致，就有可能引起移民局进一步审查。\n\n因此，他们联系了 John Davidson 律师。在初步咨询后，John Davidson 律师没有急着让他们马上递件，而是先从案件基础入手，详细检查了陈思雨的入境记录、I-20 文件、学习经历、婚姻材料以及两人的共同生活证据。他发现，这个案件最大的问题不是不能申请，而是必须把所有细节梳理清楚，让申请材料从头到尾前后一致，避免任何容易引起怀疑的地方。\n\n在 John Davidson 律师的指导下，夫妻二人开始系统准备材料。John Davidson 律师帮助他们核对所有时间节点，包括入境时间、入学时间、身份延续情况、相识交往过程、订婚和结婚经过等，并确保这些内容与表格信息、 supporting documents 和未来面谈回答能够保持一致。同时，他也帮助他们补充了婚姻真实性证据，包括共同租约、水电账单、共同账户、旅行记录、节日和家庭合影、双方与亲友往来的证明等。\n\n为了让案件更加稳妥，John Davidson 律师还专门就可能被问到的重点问题进行了提前准备。比如，如何自然说明两人的相识经过，如何解释留学生身份期间的学习安排，如何回答有关共同生活细节的问题。通过这些准备，陈思雨和李浩然不仅材料更完整，也在心理上更有信心。\n\n之后，案件顺利提交并进入处理流程。在移民局面谈时，两人能够清楚、稳定地回答问题。最终，陈思雨的 I-485 身份调整申请顺利获批，她成功获得美国永久居民身份。对他们来说，这意味着从最初的紧张不安，到最终真正稳定下来，整个过程离不开 John Davidson 律师对案件细节的把控和对申请策略的准确处理。"
        },
        {
          "id": "ice-detention-bond",
          "title": "被 ICE 拘留后在移民法庭成功获得保释",
          "category": "拘留辩护",
          "desc": "张伟被拘留后，经 John Davidson 律师争取，以 3,500 美元成功保释回家。",
          "fullDesc": "张伟在美国生活多年，一直与家人居住在加州。一次突发的执法行动中，他被 ICE 带走并送入拘留中心。事情发生得非常突然，家人几乎完全没有心理准备。张伟的妻子一边要照顾家里的孩子，一边担心丈夫长期被关押，整个人陷入极大的焦虑之中。\n\n家属最初并不清楚移民拘留后的程序，也不知道是否可以申请保释、应该准备什么材料，更不知道在法庭上应当怎样向法官证明张伟应该被释放。在这种非常被动和紧急的情况下，他们找到了 John Davidson 律师。\n\nJohn Davidson 律师接案后，首先迅速了解张伟的拘留原因、入境和身份背景、家庭情况以及是否存在影响保释的不利因素。他没有只停留在表面信息，而是重点分析：法官最关心的是什么？怎样才能证明张伟不是高逃逸风险、也不是对社区构成危险的人？围绕这些核心问题，John Davidson 律师立即开始组织保释申请策略。\n\n在准备阶段，John Davidson 律师指导家属收集和整理了大量对保释有帮助的材料，包括：张伟的家庭关系证明、与美国公民或合法居民家属的联系、固定住址证明、工作经历说明、社区支持信、教会或朋友的证明信、担保人的身份材料以及家庭成员对其依赖情况的说明。尤其重要的是，John Davidson 律师帮助家属把这些材料整理成一个有逻辑、有重点的完整包，而不是零散地交给法庭。\n\n到了保释庭当天，John Davidson 律师在法庭上清楚地向移民法官说明，张伟在美国并不是没有根基的人，他有明确的家庭责任，有稳定的居住安排，也有愿意支持他的家属和社区联系。他进一步强调，张伟如果获释，将有明确的住址和后续出庭安排，不存在故意逃避程序的情况。John Davidson 律师把重点放在“人”“家庭”“责任”和“可被监督的稳定性”上，使法官能够更全面地看到张伟的实际情况，而不是只从被拘留这个事实本身作出判断。\n\n经过陈述和争取，法官最终同意给予保释，保释金额定为 3,500 美元。这个结果对家属来说是巨大的安慰。张伟随后成功获释回家，不再需要继续被关在拘留中心中等待案件推进，而是可以在家人的陪伴下更好地准备后续移民法庭程序。\n\n这个案件对很多家庭都很有参考意义。被 ICE 拘留之后，并不代表完全没有机会，关键在于是否能及时采取正确的法律措施，并由熟悉法庭程序的律师帮助准备出一套真正能说服法官的保释材料。John Davidson 律师在这个案件中的作用，不只是出庭发言，更是在最关键的时候帮助整个家庭从混乱、恐慌中理出一条可行的法律路径。"
        },
        {
          "id": "asylum-court-transfer",
          "title": "庇护案件转入移民法庭后重新整理申请策略",
          "category": "政治庇护与上庭",
          "desc": "周雨彤在案件进入法庭后继续争取合法留美机会。",
          "fullDesc": "周雨彤来到美国后递交了庇护申请。起初，她一直以为案件只是在等待移民局处理，没想到后来却收到通知，案件被转入移民法庭。对于她来说，这个消息无疑是很大的打击。她原本就对美国移民程序不熟悉，一听到“上法庭”，第一反应就是害怕，担心是不是案件已经快要失败了。\n\n事实上，像周雨彤这样的申请人并不少。很多人在庇护案件转入移民法庭后，会因为语言问题、程序陌生、材料不完整、叙述逻辑混乱等原因，感到非常无助。周雨彤也一样。她不确定自己之前递交的内容是否足够，也不清楚之后在法庭上到底需要准备什么，更不知道怎样才能把自己的经历讲清楚。\n\n在朋友介绍下，她找到了 John Davidson 律师。John Davidson 律师在详细了解案件后，先帮助她冷静下来，并明确告诉她：案件进入法庭，并不意味着已经没有机会，而是需要更有针对性、更系统地准备。随后，他开始对周雨彤之前的申请材料进行全面梳理。\n\nJohn Davidson 律师发现，周雨彤原先的材料存在几个常见问题：个人陈述不够完整，重要事件的时间线不够清楚， supporting documents 没有突出重点，一些能够支持案件可信度的细节也没有被充分展现出来。这些问题并不是不能补救，但必须在法庭程序中尽快整理清楚。\n\n在 John Davidson 律师的帮助下，周雨彤重新整理了自己的时间线和经历说明，补充了相关 supporting documents，并对案件中的关键事实进行了更清晰的表达。John Davidson 律师还专门向她解释了移民法庭中的不同阶段，包括 master hearing、证据提交、后续个人 hearing 的准备重点等，让她对整个程序有了真正的理解，而不是只停留在“害怕上庭”的情绪里。\n\n更重要的是，John Davidson 律师帮助她提前做好法庭表达和配合准备，提醒她哪些问题必须如实、清楚地回答，哪些文件必须提前准备，哪些地方需要特别注意前后一致。通过这些准备，周雨彤不再像一开始那样完全不知所措，而是慢慢建立起面对案件的信心。\n\n案件进入法庭之后，最怕的不是困难本身，而是申请人因为不知道该做什么而错过关键准备时间。周雨彤的案件说明，在庇护申请被转入法庭后，只要及时寻求有经验的律师帮助，重新梳理事实、强化证据、正确理解程序，仍然有机会继续争取合法留在美国的救济。"
        }
      ]
    },
    "contactPage": {
      "title": "联系我们",
      "subtitle": "请联系我们进行免费咨询。我们随时准备为您提供移民法律帮助。",
      "getInTouch": "联系方式",
      "office": "办公室",
      "phone": "电话",
      "email": "邮箱",
      "hours": "工作时间",
      "monFri": "周一至周五",
      "monFriTime": "电话联系，需预约",
      "weekend": "周末",
      "weekendTime": "上午 10:00 - 下午 5:00 (仅限电话)",
      "sendMsg": "发送信息",
      "form": {
        "firstName": "名字",
        "lastName": "姓氏",
        "email": "邮箱地址",
        "phone": "电话号码",
        "message": "您的留言",
        "submit": "发送信息"
      }
    },
    "contact": {
      "title": "联系戴维森移民",
      "intro1": "我们致力于为每位客户提供优质的法律服务，并保持紧密的沟通。我们经验丰富的律师助理团队负责与客户的日常联络，确保及时回复您的问题。",
      "intro2": "欢迎通过以下方式与我们联系。我们的办公时间为周一至周五上午9点至下午6点。周末上午10点至下午6点提供电话咨询服务。如需在非工作时间联系，请留言，我们的律师会尽快回复。",
      "phoneLabel": "电话",
      "phone": "(626) 215-0049",
      "emailLabel": "邮箱",
      "email": "jdimmigrationlaw@gmail.com",
      "addressLabel": "地址",
      "address": "1108 S Baldwin Ave, Arcadia, CA 91010",
      "wechatLabel": "微信",
      "wechatId": "jdimmigration",
      "processTitle": "我们的服务流程",
      "process": [
        { "title": "1. 预约与面谈", "desc": "联系我们预约初步咨询。我们将与您面谈，深入交流并了解您的具体情况和移民目标。" },
        { "title": "2. 拟定合同与策略", "desc": "我们为您量身定制法律策略，拟定清晰的合同并签字确认。我们支持分期付款，减轻您的经济压力。" },
        { "title": "3. 尽心办理与沟通", "desc": "我们全力以赴为您准备和提交案件。在整个过程中，我们尽力做到有问必答，及时回复您的所有消息，让您随时了解进展。" },
        { "title": "4. 成功与后续支持", "desc": "我们与您共同庆祝成功，并为您作为美国居民或公民的下一步提供专业指导。" }
      ]
    },
    "footer": {
      "rights": "保留所有权利。",
      "about": "关于我们",
      "privacy": "隐私政策",
      "terms": "服务条款",
      "coreServices": "核心业务",
      "contactUs": "联系我们",
      "businessHours": "营业时间",
      "monFri": "周一至周五",
      "monFriTime": "电话联系，可预约面谈",
      "weekend": "周末",
      "weekendTime": "10:00 AM - 5:00 PM (电话联系)",
      "desc": "戴维森移民律师事务所位于加州洛杉矶，专注于庇护申请、亲属移民、拘留辩护及各类复杂移民案件，致力于保护您的合法权益。"
    }
  }
};
