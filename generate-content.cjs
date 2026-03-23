const fs = require('fs');

const generateContent = () => {
  const enNav = { home: 'Home', about: 'About Us', services: 'Practice Areas', cases: 'Success Cases', contact: 'Contact' };
  const zhNav = { home: '首页', about: '关于我们', services: '业务领域', cases: '成功案例', contact: '联系我们' };

  const enHero = { title: 'Davidson Immigration Law', subtitle: 'Navigating Your Future with Precision and Experience', cta: 'Get a Consultation' };
  const zhHero = { title: '戴维森移民律师事务所', subtitle: '以精准与经验，为您导航未来', cta: '免费咨询' };

  const enAbout = { title: 'Expert Legal Representation', lawyerName: 'Davidson', lawyerTitle: 'Attorney at Law', lawyerDesc: 'With nearly a decade of dedicated experience in immigration law, Attorney Davidson provides steadfast, strategic, and compassionate legal representation to individuals and families navigating the complex U.S. immigration system.' };
  const zhAbout = { title: '专业的法律代表', lawyerName: 'Davidson', lawyerTitle: '执业律师', lawyerDesc: '拥有近10年丰富的移民法律经验，Davidson 律师致力于为个人和家庭在复杂的美国移民系统中提供稳健、具有战略性且充满关怀的法律代表服务。' };

  const categoriesEn = [
    { id: 'us-citizen-relatives', title: 'Relatives of U.S. Citizens', desc: 'Green card applications for immediate relatives of U.S. citizens.' },
    { id: 'green-card-relatives', title: 'Relatives of Green Card Holders', desc: 'Green card applications for relatives of permanent residents.' },
    { id: 'employment', title: 'Employment Immigration', desc: 'Achieving your career goals in the United States.' },
    { id: 'green-card-services', title: 'Services for Green Card Holders', desc: 'Renewals, naturalization, and other services.' },
    { id: 'visas', title: 'Tourist & Student Visas', desc: 'Extensions and status changes for temporary visitors.' },
    { id: 'rfe-noid', title: 'RFE, NOID, Reopen', desc: 'Handling complex responses and reopening denied cases.' },
    { id: 'asylum', title: 'Asylum Seekers', desc: 'Work permits and green cards for asylum seekers.' }
  ];

  const categoriesZh = [
    { id: 'us-citizen-relatives', title: '美国公民的亲戚', desc: '为美国公民的直系亲属提供绿卡申请服务。' },
    { id: 'green-card-relatives', title: '绿卡持有者的亲戚', desc: '为永久居民的亲属提供绿卡申请服务。' },
    { id: 'employment', title: '职业移民', desc: '助您在美国实现职业与商业目标。' },
    { id: 'green-card-services', title: '绿卡持有者的服务', desc: '绿卡更新、入籍及其他相关服务。' },
    { id: 'visas', title: '旅游签证，学生签证', desc: '临时访客的签证延期和身份转换。' },
    { id: 'rfe-noid', title: 'RFE, NOID, 重新开案', desc: '处理复杂的补充材料、意向拒绝信及重新开案。' },
    { id: 'asylum', title: '庇护申请者', desc: '为庇护申请者提供工卡和绿卡申请服务。' }
  ];

  const itemsEn = [];
  const itemsZh = [];

  const addItem = (id, catId, titleE, titleZ, shortE, shortZ, descE, descZ, fullE, fullZ, reqE, reqZ, costE, costZ, docE, docZ, caseE, caseZ) => {
    itemsEn.push({
      id, categoryId: catId, title: titleE, shortDesc: shortE, desc: descE, fullDescription: fullE,
      requirements: { title: 'Requirements', items: reqE },
      costs: { title: 'Application Costs', items: costE },
      documents: docE,
      cases: caseE
    });
    itemsZh.push({
      id, categoryId: catId, title: titleZ, shortDesc: shortZ, desc: descZ, fullDescription: fullZ,
      requirements: { title: '申请要求', items: reqZ },
      costs: { title: '在线申请费用', items: costZ },
      documents: docZ,
      cases: caseZ
    });
  };

  // 1. USC Spouse
  addItem('usc-spouse', 'us-citizen-relatives', 
    'Spouse', '配偶', 
    'Adjustment of Status I-130 + I-485', '调整身份 I-130 + I-485 表',
    'Spouse inside or outside the U.S.', '配偶在美国境内或境外',
    'Comprehensive services for spouses of U.S. citizens, whether they are currently inside the U.S. (Adjustment of Status) or outside (Consular Processing).',
    '为美国公民的配偶提供全面的服务，无论他们目前是在美国境内（身份调整）还是在境外（领事馆程序）。',
    ['The petitioner is a U.S. citizen', 'The U.S. citizen meets the minimum income requirements', 'The beneficiary entered the U.S. legally (for Adjustment of Status)', 'Both parties can prove the relationship is bona fide'],
    ['美国申请者是美国公民', '美国公民的收入达到最低标准', '受益人合法地入境（适用于境内调整身份）', '双方能证明关系的真实性'],
    [{name: 'Attorney Fee', price: '$3,000 (Estimated)'}, {name: 'USCIS Filing Fee (I-130 + I-485)', price: '$2,115'}],
    [{name: '律师费', price: '$3,000 (预估)'}, {name: '移民局手续费 (I-130 + I-485)', price: '$2,115'}],
    [{category: 'U.S. Citizen Must Provide', items: ['Proof of citizenship', 'Tax returns (1040) and W-2s', 'Pay stubs']}, {category: 'Beneficiary Must Provide', items: ['Passport', 'Birth certificate', 'Medical exam (I-693)']}, {category: 'Proof of Relationship', items: ['Marriage certificate', 'Joint lease/bank accounts', 'Photos']}],
    [{category: '美国公民必须提供', items: ['公民身份证明', '税单 (1040) 和 W-2', '工资单']}, {category: '受益人必须提供', items: ['护照', '出生公证', '体检报告 (I-693)']}, {category: '关系证明', items: ['结婚证', '共同租房合同/银行账户', '合照']}],
    [{title: 'Approved in 3 Months', desc: 'Successfully helped a couple get their green card approved without an interview in just 3 months.'}],
    [{title: '3个月免面谈获批', desc: '成功协助一对夫妇在短短3个月内获得绿卡批准，且无需面谈。'}]
  );

  // 2. USC Parents
  addItem('usc-parents', 'us-citizen-relatives',
    'Parents', '父母',
    'Adjustment of Status I-130 + I-485', '调整身份 I-130 + I-485 表',
    'Parents inside or outside the U.S.', '父母在美国境内或境外',
    'Assisting U.S. citizens over 21 in sponsoring their parents for permanent residency.',
    '协助 21 岁以上的美国公民担保其父母获得永久居留权。',
    ['The petitioner is a U.S. citizen', 'The petitioner is at least 21 years old', 'Meets minimum income requirements'],
    ['申请人是美国公民', '申请人年满21周岁', '满足最低收入要求'],
    [{name: 'Attorney Fee', price: '$2,500 (Estimated)'}, {name: 'USCIS Filing Fee', price: '$2,115'}],
    [{name: '律师费', price: '$2,500 (预估)'}, {name: '移民局手续费', price: '$2,115'}],
    [{category: 'U.S. Citizen Must Provide', items: ['Proof of citizenship', 'Birth certificate showing parent names', 'Tax returns']}, {category: 'Parent Must Provide', items: ['Passport', 'Birth certificate', 'Medical exam']}],
    [{category: '美国公民必须提供', items: ['公民身份证明', '显示父母名字的出生公证', '税单']}, {category: '父母必须提供', items: ['护照', '出生公证', '体检报告']}],
    [{title: 'Parent AOS Approved', desc: 'Parent entered on B2 visa and successfully adjusted status within 5 months.'}],
    [{title: '父母境内调整身份获批', desc: '父母持B2签证入境，在5个月内成功调整身份获得绿卡。'}]
  );

  // 3. EB1A
  addItem('eb1a', 'employment',
    'Extraordinary Ability EB-1A', '杰出人才 EB-1A',
    'No employer sponsor needed', '无需雇主支持',
    'For individuals with extraordinary ability.', '为具有杰出才华和成就的个人提供。',
    'EB-1A is a prestigious category that does not require an employer sponsor. We help you build a compelling case demonstrating sustained national or international acclaim.',
    'EB-1A 是一项无需雇主担保的顶级移民类别。我们帮助您建立令人信服的案件，证明您享有国家或国际声誉。',
    ['Must meet at least 3 of the 10 criteria (e.g., awards, publications, judging, high salary) OR have a major internationally recognized award.', 'Must intend to continue working in the field of expertise.', 'Must substantially benefit the U.S.'],
    ['必须满足10项标准中的至少3项（如：奖项、发表文章、担任评委、高薪等）或获得过一次国际重大奖项。', '必须打算继续在专业领域工作。', '必须能为美国带来实质性利益。'],
    [{name: 'Attorney Fee', price: '$6,000+ (Varies by case)'}, {name: 'USCIS I-140 Fee', price: '$715'}, {name: 'Premium Processing (Optional)', price: '$2,805'}],
    [{name: '律师费', price: '$6,000+ (视案件复杂程度而定)'}, {name: '移民局 I-140 手续费', price: '$715'}, {name: '加急处理费 (可选)', price: '$2,805'}],
    [{category: 'Evidence of Extraordinary Ability', items: ['Certificates of major awards', 'Published materials about you', 'Evidence of judging others work', 'Evidence of original contributions', 'Scholarly articles', 'Evidence of high salary']}, {category: 'Other Documents', items: ['Detailed CV', 'Recommendation letters from independent experts', 'Personal statement']}],
    [{category: '杰出能力证据', items: ['重大奖项证书', '关于您的媒体报道', '担任评委的证据', '原创性贡献证据', '学术文章', '高薪证据']}, {category: '其他文件', items: ['详细简历', '独立专家的推荐信', '个人陈述']}],
    [{title: 'EB-1A Approved in 10 Days', desc: 'A researcher in AI got their EB-1A approved in just 10 days with Premium Processing.'}],
    [{title: 'EB-1A 10天获批', desc: '一位人工智能领域的研究员在使用加急处理后，仅用10天即获批EB-1A。'}]
  );

  // 4. NIW
  addItem('niw', 'employment',
    'National Interest Waiver (NIW)', '国家利益豁免 (NIW)',
    'Bypass labor certification', '豁免劳工证程序',
    'For work benefiting the U.S.', '如果您的工作符合美国国家利益。',
    'The NIW allows professionals with advanced degrees or exceptional ability to self-petition. We craft detailed arguments showing that your endeavor has substantial merit and national importance.',
    'NIW 允许拥有高学历或特殊技能的专业人士自行申请绿卡。我们为您精心撰写论证，证明您的事业具有实质性价值和国家重要性。',
    ['Hold an advanced degree (Master’s or higher) OR have exceptional ability.', 'Proposed endeavor has substantial merit and national importance.', 'Well positioned to advance the endeavor.', 'Beneficial to waive the job offer and labor certification requirements.'],
    ['拥有高等学位（硕士或以上）或具备特殊技能。', '提议的赴美工作具有实质性价值和国家重要性。', '申请人处于推进该事业的有利位置。', '豁免工作邀请和劳工证要求对美国有益。'],
    [{name: 'Attorney Fee', price: '$5,000+ (Varies by case)'}, {name: 'USCIS I-140 Fee', price: '$715'}],
    [{name: '律师费', price: '$5,000+ (视案件复杂程度而定)'}, {name: '移民局 I-140 手续费', price: '$715'}],
    [{category: 'Academic & Professional Records', items: ['Advanced degree certificates and transcripts', 'Licenses or certifications', 'Letters documenting 10+ years of experience (if applying under exceptional ability)']}, {category: 'NIW Evidence', items: ['Detailed business plan or research proposal', 'Evidence of past achievements (patents, publications, funding)', 'Recommendation letters from industry leaders']}],
    [{category: '学术与专业记录', items: ['高等学位证书和成绩单', '执照或认证', '证明10年以上经验的信件（如果以特殊技能申请）']}, {category: 'NIW 证据', items: ['详细的商业计划或研究计划', '过去成就的证据（专利、出版物、资金）', '行业领袖的推荐信']}],
    [{title: 'NIW Approved for Entrepreneur', desc: 'Successfully argued national importance for a startup founder in the renewable energy sector.'}],
    [{title: '创业者NIW获批', desc: '成功为一位可再生能源领域的初创公司创始人论证了其工作的国家重要性并获批。'}]
  );

  // 5. Naturalization
  addItem('naturalization', 'green-card-services',
    'Naturalization', '入籍',
    'N-400 Application', 'N-400 申请',
    'Low-income families may qualify for fee waivers', '低收入家庭可以豁免移民局的费用',
    'The final step to becoming a U.S. citizen. We assist with N-400 applications and interview preparation.',
    '成为美国公民的最后一步。我们协助完成 N-400 申请和面谈准备。',
    ['Be at least 18 years old.', 'Be a lawful permanent resident for at least 5 years (or 3 years if married to a U.S. citizen).', 'Have continuous residence and physical presence in the U.S.', 'Be able to read, write, and speak basic English.', 'Have a basic understanding of U.S. history and government.', 'Be a person of good moral character.'],
    ['年满18周岁。', '成为合法永久居民至少5年（如果与美国公民结婚并共同生活则为3年）。', '满足在美国的连续居住和实际居住要求。', '能够读、写、说基本的英语。', '对美国历史和政府有基本的了解。', '具备良好的道德品质。'],
    [{name: 'Attorney Fee', price: '$1,500 (Estimated)'}, {name: 'USCIS N-400 Fee', price: '$710 (Online) / $760 (Paper)'}],
    [{name: '律师费', price: '$1,500 (预估)'}, {name: '移民局 N-400 手续费', price: '$710 (在线) / $760 (纸质)'}],
    [{category: 'Required Documents', items: ['Copy of Green Card (front and back)', 'Copy of State ID or Driver\'s License', 'Most recent tax returns (last 5 or 3 years)', 'List of all trips outside the U.S. lasting longer than 24 hours', 'If applicable: Marriage certificate, divorce decrees, traffic tickets or court dispositions']}],
    [{category: '所需材料', items: ['绿卡正反面复印件', '州身份证或驾照复印件', '最近的税单（过去5年或3年）', '所有离开美国超过24小时的旅行记录', '如适用：结婚证、离婚判决书、交通罚单或法庭结案单']}],
    [{title: 'Citizenship with Traffic Violations', desc: 'Successfully helped a client naturalize despite having multiple past traffic violations by properly disclosing and explaining them.'}],
    [{title: '有交通违规记录成功入籍', desc: '尽管客户过去有多次交通违规记录，通过妥善披露和解释，成功帮助客户入籍。'}]
  );

  // Generic filler for the rest to save space but keep them functional
  const genericIds = [
    'usc-children-under-21', 'gc-spouse', 'gc-children-under-21', 'gc-children-over-21',
    'renew-10yr', 'reentry-permit', 'remove-conditions', 'extend-tourist', 'f-to-b', 'b-to-f',
    'reply-rfe', 'reply-noid', 'reopen-case', 'renew-c8', 'renew-a5', 'asylum-gc'
  ];

  const genericData = {
    'usc-children-under-21': { cat: 'us-citizen-relatives', tE: 'Children Under 21', tZ: '小于21岁的子女', sE: 'Adjustment of Status I-130 + I-485', sZ: '调整身份 I-130 + I-485 表' },
    'gc-spouse': { cat: 'green-card-relatives', tE: 'Spouse of GC Holder', tZ: '绿卡持有者配偶', sE: 'Consular Processing', sZ: '领事馆程序' },
    'gc-children-under-21': { cat: 'green-card-relatives', tE: 'Children Under 21', tZ: '小于21岁的子女', sE: 'Consular Processing', sZ: '领事馆程序' },
    'gc-children-over-21': { cat: 'green-card-relatives', tE: 'Children Over 21', tZ: '大于21岁的子女', sE: 'Consular Processing', sZ: '领事馆程序' },
    'renew-10yr': { cat: 'green-card-services', tE: 'Renew 10-Year Green Card', tZ: '更新十年绿卡', sE: 'I-90 Application', sZ: 'I-90 申请' },
    'reentry-permit': { cat: 'green-card-services', tE: 'Re-entry Permit', tZ: '回美证', sE: 'I-131 Application', sZ: 'I-131 申请' },
    'remove-conditions': { cat: 'green-card-services', tE: 'Remove Conditions', tZ: '临时绿卡转永久绿卡', sE: 'I-751 Application', sZ: 'I-751 申请' },
    'extend-tourist': { cat: 'visas', tE: 'Extend Tourist Visa', tZ: '延期旅游签证', sE: 'Online Application', sZ: '在线延期旅游签证' },
    'f-to-b': { cat: 'visas', tE: 'F to B Status', tZ: 'F签证转换B身份', sE: 'Change of Status', sZ: '学生签证转旅游身份' },
    'b-to-f': { cat: 'visas', tE: 'B to F Status', tZ: '旅游签证转学生身份', sE: 'Change of Status', sZ: '旅游签证转学生身份' },
    'reply-rfe': { cat: 'rfe-noid', tE: 'Reply to RFE', tZ: '回复 RFE', sE: 'Request for Evidence', sZ: '处理移民局的补件通知' },
    'reply-noid': { cat: 'rfe-noid', tE: 'Reply to NOID', tZ: '回复 NOID', sE: 'Notice of Intent to Deny', sZ: '处理意向拒绝信' },
    'reopen-case': { cat: 'rfe-noid', tE: 'Reopen Case', tZ: '重新开案', sE: 'Motion to Reopen', sZ: '重新打开被拒绝的案子' },
    'renew-c8': { cat: 'asylum', tE: 'Renew C8 EAD', tZ: '更新 C8 工卡', sE: 'Work Permit', sZ: '工卡更新' },
    'renew-a5': { cat: 'asylum', tE: 'Renew A5 EAD', tZ: '更新 A5 工卡', sE: 'Work Permit', sZ: '工卡更新' },
    'asylum-gc': { cat: 'asylum', tE: 'Asylum Green Card', tZ: '庇护绿卡', sE: 'Adjustment of Status', sZ: '身份调整' }
  };

  genericIds.forEach(id => {
    const d = genericData[id];
    addItem(id, d.cat, 
      d.tE, d.tZ, 
      d.sE, d.sZ, 
      'Professional legal assistance for your immigration needs.', '为您提供专业的移民法律援助。',
      'We provide comprehensive and dedicated legal services to ensure your application is prepared accurately and submitted on time.', '我们提供全面且专注的法律服务，确保您的申请准确无误并按时提交。',
      ['Meet the specific eligibility criteria for this category', 'Provide all required supporting documentation', 'No disqualifying criminal or immigration history'],
      ['满足该类别的特定资格标准', '提供所有必需的支持文件', '没有不符合资格的犯罪或移民历史'],
      [{name: 'Attorney Fee', price: 'Contact us for a quote'}, {name: 'USCIS Filing Fee', price: 'Varies by form'}],
      [{name: '律师费', price: '请联系我们获取报价'}, {name: '移民局手续费', price: '视具体表格而定'}],
      [{category: 'Standard Documents', items: ['Valid Passport', 'Current immigration status documents', 'Relevant civil documents (birth/marriage certificates)']}],
      [{category: '标准文件', items: ['有效护照', '当前的移民身份文件', '相关的民事文件（出生/结婚证明）']}],
      [{title: 'Successful Application', desc: 'We have successfully handled numerous cases in this category, ensuring smooth processing for our clients.'}],
      [{title: '成功申请', desc: '我们已成功处理了大量此类案件，确保客户的申请顺利进行。'}]
    );
  });

  const casesPageEn = {
    title: 'Success Cases',
    subtitle: 'Real stories of how we helped our clients achieve their American Dream.',
    items: [
      { title: 'EB-1A Approved in 10 Days', category: 'Employment', desc: 'A researcher in AI got their EB-1A approved in just 10 days with Premium Processing, despite having only 150 citations.' },
      { title: 'Parent AOS Approved Without Interview', category: 'Family', desc: 'Successfully helped a U.S. citizen petition for their mother who entered on a B2 visa, approved without an interview in 4 months.' },
      { title: 'Overcame a Complex NOID', category: 'Complex Cases', desc: 'Successfully responded to a Notice of Intent to Deny (NOID) for an employment-based petition by providing extensive expert testimonies.' },
      { title: 'Naturalization with Past Violations', category: 'Citizenship', desc: 'Guided a client through the naturalization process successfully, properly addressing and explaining past traffic and minor infractions.' }
    ]
  };

  const casesPageZh = {
    title: '成功案例',
    subtitle: '我们帮助客户实现美国梦的真实故事。',
    items: [
      { title: 'EB-1A 10天获批', category: '职业移民', desc: '一位人工智能领域的研究员，尽管只有150次引用，但在使用加急处理后，仅用10天即获批EB-1A。' },
      { title: '父母境内调整身份免面谈获批', category: '亲属移民', desc: '成功协助一位美国公民为持B2签证入境的母亲申请绿卡，4个月内免面谈直接获批。' },
      { title: '成功克服复杂的意向拒绝信 (NOID)', category: '疑难案件', desc: '通过提供大量的专家证词，成功回复了一份针对职业移民申请的意向拒绝信 (NOID)。' },
      { title: '有违规记录成功入籍', category: '公民入籍', desc: '妥善处理并解释了过去的交通违规和轻微违规记录，成功指导客户完成入籍程序。' }
    ]
  };

  const contactEn = {
    title: 'Contact Us', subtitle: 'We are here to help you navigate your immigration journey.', email: 'Email', phone: 'Phone', address: 'Address', cta: 'Reach Out Today', processTitle: 'Our Working Process',
    process: [
      { title: '1. Schedule & Meet', desc: 'Contact us to schedule an initial consultation. We will meet to discuss your specific situation and goals.' },
      { title: '2. Strategy & Contract', desc: 'We formulate a tailored legal strategy, draft a clear contract, and agree on terms. Installment payment plans are available.' },
      { title: '3. Execution & Updates', desc: 'We diligently prepare and file your case. We strive to promptly answer all your messages and keep you updated every step of the way.' },
      { title: '4. Success & Follow-up', desc: 'We celebrate your success and provide guidance on your next steps as a U.S. resident or citizen.' }
    ]
  };

  const contactZh = {
    title: '联系我们', subtitle: '我们在这里帮助您顺利完成移民之旅。', email: '电子邮件', phone: '电话', address: '地址', cta: '立即联系', processTitle: '我们的服务流程',
    process: [
      { title: '1. 预约与面谈', desc: '联系我们预约初步咨询。我们将与您面谈，深入交流并了解您的具体情况和移民目标。' },
      { title: '2. 拟定合同与策略', desc: '我们为您量身定制法律策略，拟定清晰的合同并签字确认。我们支持分期付款，减轻您的经济压力。' },
      { title: '3. 尽心办理与沟通', desc: '我们全力以赴为您准备和提交案件。在整个过程中，我们尽力做到有问必答，及时回复您的所有消息，让您随时了解进展。' },
      { title: '4. 成功与后续支持', desc: '我们与您共同庆祝成功，并为您作为美国居民或公民的下一步提供专业指导。' }
    ]
  };

  const contentObj = {
    en: { nav: enNav, hero: enHero, about: enAbout, services: { title: 'Practice Areas', categories: categoriesEn, items: itemsEn }, casesPage: casesPageEn, contact: contactEn, footer: { rights: 'All rights reserved.' } },
    zh: { nav: zhNav, hero: zhHero, about: zhAbout, services: { title: '业务领域', categories: categoriesZh, items: itemsZh }, casesPage: casesPageZh, contact: contactZh, footer: { rights: '保留所有权利。' } }
  };

  const fileContent = `export type ServiceItem = {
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
  costs?: {
    title: string;
    items: { name: string; price: string }[];
  };
  documents?: {
    category: string;
    items: string[];
  }[];
};

export const content = ${JSON.stringify(contentObj, null, 2)};
`;

  fs.writeFileSync('src/content.ts', fileContent);
  console.log('Generated content.ts successfully!');
};

generateContent();
