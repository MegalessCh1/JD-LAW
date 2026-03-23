import fs from 'fs';

const contentPath = './src/content.ts';
let fileContent = fs.readFileSync(contentPath, 'utf-8');

// We will replace the `services` object in both `en` and `zh`
// First, let's extract the new structure we want.

const newServicesEn = `{
      "title": "Practice Areas",
      "categories": [
        {
          "id": "marriage-green-card",
          "title": "Marriage-Based Green Card",
          "desc": "Comprehensive services for spouses of U.S. citizens and permanent residents."
        },
        {
          "id": "asylum",
          "title": "Asylum",
          "desc": "Dedicated representation for asylum seekers seeking safety in the U.S."
        },
        {
          "id": "detention-defense",
          "title": "Immigration Detention & Deportation Defense",
          "desc": "Aggressive defense for individuals facing deportation or in immigration detention."
        },
        {
          "id": "complex-cases",
          "title": "Complex Cases & Appeals",
          "desc": "Handling RFEs, NOIDs, Motions to Reopen, and complex immigration challenges."
        }
      ],
      "items": [
        {
          "id": "marriage-aos",
          "categoryId": "marriage-green-card",
          "title": "Adjustment of Status",
          "shortDesc": "For spouses currently in the U.S.",
          "desc": "I-130 & I-485 applications",
          "fullDescription": "We guide you through the entire process of applying for a green card based on marriage while you are inside the United States.",
          "requirements": {
            "title": "Requirements",
            "items": [
              "Valid marriage to a U.S. citizen or permanent resident",
              "Proof of bona fide relationship",
              "Lawful entry into the U.S. (in most cases)",
              "Sponsor meets income requirements"
            ]
          },
          "costs": {
            "title": "Government Fees",
            "items": [
              "I-130: $675",
              "I-485: $1440"
            ]
          }
        },
        {
          "id": "marriage-consular",
          "categoryId": "marriage-green-card",
          "title": "Consular Processing",
          "shortDesc": "For spouses outside the U.S.",
          "desc": "I-130 & DS-260 applications",
          "fullDescription": "Assistance with immigrant visa processing through U.S. embassies and consulates abroad for spouses of U.S. citizens and permanent residents.",
          "requirements": {
            "title": "Requirements",
            "items": [
              "Valid marriage to a U.S. citizen or permanent resident",
              "Proof of bona fide relationship",
              "Sponsor meets income requirements"
            ]
          },
          "costs": {
            "title": "Government Fees",
            "items": [
              "I-130: $675",
              "NVC & Visa Fees: ~$445"
            ]
          }
        },
        {
          "id": "affirmative-asylum",
          "categoryId": "asylum",
          "title": "Affirmative Asylum",
          "shortDesc": "Applying with USCIS",
          "desc": "For individuals not in removal proceedings",
          "fullDescription": "We help you prepare and file your I-589 application with USCIS, including gathering evidence and preparing for your asylum interview.",
          "requirements": {
            "title": "Requirements",
            "items": [
              "Physically present in the U.S.",
              "Apply within 1 year of arrival (exceptions apply)",
              "Well-founded fear of persecution"
            ]
          },
          "costs": {
            "title": "Government Fees",
            "items": [
              "I-589: No fee"
            ]
          }
        },
        {
          "id": "defensive-asylum",
          "categoryId": "asylum",
          "title": "Defensive Asylum",
          "shortDesc": "Applying in Immigration Court",
          "desc": "For individuals in removal proceedings",
          "fullDescription": "Aggressive representation in immigration court to defend against deportation by seeking asylum before an Immigration Judge.",
          "requirements": {
            "title": "Requirements",
            "items": [
              "Currently in removal proceedings",
              "Well-founded fear of persecution"
            ]
          },
          "costs": {
            "title": "Government Fees",
            "items": [
              "I-589: No fee"
            ]
          }
        },
        {
          "id": "bond-hearings",
          "categoryId": "detention-defense",
          "title": "Bond Hearings",
          "shortDesc": "Release from ICE Custody",
          "desc": "Securing release from immigration detention",
          "fullDescription": "We represent detained individuals in bond hearings to secure their release from ICE custody so they can fight their case from home.",
          "requirements": {
            "title": "Requirements",
            "items": [
              "Currently in ICE custody",
              "Eligible for bond (not subject to mandatory detention)",
              "Not a flight risk or danger to the community"
            ]
          },
          "costs": {
            "title": "Government Fees",
            "items": [
              "Bond Amount: Varies (Set by Judge/ICE)"
            ]
          }
        },
        {
          "id": "deportation-defense",
          "categoryId": "detention-defense",
          "title": "Deportation Defense",
          "shortDesc": "Representation in Court",
          "desc": "Fighting removal proceedings",
          "fullDescription": "Comprehensive defense strategies in Immigration Court, including Cancellation of Removal, Waivers, and Asylum.",
          "requirements": {
            "title": "Requirements",
            "items": [
              "Notice to Appear (NTA) issued",
              "Active case in Immigration Court"
            ]
          },
          "costs": {
            "title": "Government Fees",
            "items": [
              "Varies based on relief sought"
            ]
          }
        },
        {
          "id": "rfe-response",
          "categoryId": "complex-cases",
          "title": "RFE & NOID Responses",
          "shortDesc": "Responding to USCIS",
          "desc": "Requests for Evidence & Notices of Intent to Deny",
          "fullDescription": "Expert assistance in drafting strong, evidence-backed responses to USCIS RFEs and NOIDs to save your case from denial.",
          "requirements": {
            "title": "Requirements",
            "items": [
              "Received an RFE or NOID from USCIS",
              "Within the response deadline"
            ]
          },
          "costs": {
            "title": "Government Fees",
            "items": [
              "None for the response itself"
            ]
          }
        }
      ]
    }`;

const newServicesZh = `{
      "title": "业务领域",
      "categories": [
        {
          "id": "marriage-green-card",
          "title": "结婚绿卡",
          "desc": "为美国公民和永久居民的配偶提供全面的绿卡申请服务。"
        },
        {
          "id": "asylum",
          "title": "政治庇护",
          "desc": "为在美国寻求安全保护的庇护申请者提供专业的法律代表。"
        },
        {
          "id": "detention-defense",
          "title": "移民监狱保释与递解辩护",
          "desc": "为面临驱逐出境或被关押在移民监狱的客户提供强有力的辩护。"
        },
        {
          "id": "complex-cases",
          "title": "疑难案件及其他",
          "desc": "处理补充材料(RFE)、意向拒绝信(NOID)、重新开案及其他复杂移民挑战。"
        }
      ],
      "items": [
        {
          "id": "marriage-aos",
          "categoryId": "marriage-green-card",
          "title": "境内调整身份",
          "shortDesc": "适用于目前在美国境内的配偶",
          "desc": "I-130 & I-485 申请",
          "fullDescription": "我们指导您完成在美国境内基于婚姻申请绿卡的整个过程，确保材料准备充分，流程顺利。",
          "requirements": {
            "title": "申请要求",
            "items": [
              "与美国公民或永久居民有合法婚姻",
              "证明婚姻关系的真实性",
              "合法入境美国（大多数情况下）",
              "担保人满足收入要求"
            ]
          },
          "costs": {
            "title": "政府规费",
            "items": [
              "I-130: $675",
              "I-485: $1440"
            ]
          }
        },
        {
          "id": "marriage-consular",
          "categoryId": "marriage-green-card",
          "title": "领事馆程序",
          "shortDesc": "适用于目前在美国境外的配偶",
          "desc": "I-130 & DS-260 申请",
          "fullDescription": "协助美国公民和永久居民的配偶通过海外美国大使馆和领事馆办理移民签证程序。",
          "requirements": {
            "title": "申请要求",
            "items": [
              "与美国公民或永久居民有合法婚姻",
              "证明婚姻关系的真实性",
              "担保人满足收入要求"
            ]
          },
          "costs": {
            "title": "政府规费",
            "items": [
              "I-130: $675",
              "NVC及签证费: 约$445"
            ]
          }
        },
        {
          "id": "affirmative-asylum",
          "categoryId": "asylum",
          "title": "主动庇护",
          "shortDesc": "向移民局(USCIS)申请",
          "desc": "适用于未处于驱逐程序中的个人",
          "fullDescription": "我们帮助您准备并向USCIS提交I-589申请，包括收集证据和为您准备庇护面谈。",
          "requirements": {
            "title": "申请要求",
            "items": [
              "目前身在美国境内",
              "抵达美国后1年内申请（有例外情况）",
              "对迫害有充分理由的恐惧"
            ]
          },
          "costs": {
            "title": "政府规费",
            "items": [
              "I-589: 无申请费"
            ]
          }
        },
        {
          "id": "defensive-asylum",
          "categoryId": "asylum",
          "title": "防御性庇护",
          "shortDesc": "在移民法庭申请",
          "desc": "适用于处于驱逐程序中的个人",
          "fullDescription": "在移民法庭提供强有力的代理，通过在移民法官面前寻求庇护来辩护免受驱逐出境。",
          "requirements": {
            "title": "申请要求",
            "items": [
              "目前处于驱逐程序中",
              "对迫害有充分理由的恐惧"
            ]
          },
          "costs": {
            "title": "政府规费",
            "items": [
              "I-589: 无申请费"
            ]
          }
        },
        {
          "id": "bond-hearings",
          "categoryId": "detention-defense",
          "title": "移民监狱保释",
          "shortDesc": "从ICE拘留中获释",
          "desc": "争取从移民监狱中保释",
          "fullDescription": "我们代表被拘留的个人参加保释听证会，争取从ICE拘留中获释，以便他们可以在家中应对案件。",
          "requirements": {
            "title": "申请要求",
            "items": [
              "目前被ICE拘留",
              "符合保释资格（不受强制拘留限制）",
              "没有潜逃风险或对社区构成危险"
            ]
          },
          "costs": {
            "title": "政府规费",
            "items": [
              "保释金: 金额不等（由法官或ICE设定）"
            ]
          }
        },
        {
          "id": "deportation-defense",
          "categoryId": "detention-defense",
          "title": "递解出境辩护",
          "shortDesc": "移民法庭代理",
          "desc": "应对驱逐出境程序",
          "fullDescription": "在移民法庭提供全面的辩护策略，包括取消递解出境、豁免和庇护申请。",
          "requirements": {
            "title": "申请要求",
            "items": [
              "已收到出庭通知 (NTA)",
              "在移民法庭有正在进行的案件"
            ]
          },
          "costs": {
            "title": "政府规费",
            "items": [
              "根据寻求的救济方式而有所不同"
            ]
          }
        },
        {
          "id": "rfe-response",
          "categoryId": "complex-cases",
          "title": "RFE & NOID 回复",
          "shortDesc": "回复移民局要求",
          "desc": "补充材料通知 & 意向拒绝信",
          "fullDescription": "提供专家协助，起草强有力、有证据支持的回复，以应对USCIS的RFE和NOID，挽救您的案件免遭拒绝。",
          "requirements": {
            "title": "申请要求",
            "items": [
              "收到USCIS的RFE或NOID",
              "在回复截止日期内"
            ]
          },
          "costs": {
            "title": "政府规费",
            "items": [
              "回复本身无政府规费"
            ]
          }
        }
      ]
    }`;

// Replace English services
const enStart = fileContent.indexOf('"services": {');
let enEnd = fileContent.indexOf('    "about": {', enStart);
if (enEnd === -1) {
  enEnd = fileContent.indexOf('    "contact": {', enStart);
}
// Actually, let's use regex or careful parsing.
// In content.ts, English "services" is inside "en": { ... "services": { ... }, "contact": { ... } }
// Let's just do a string replacement using a regex that matches the services object.

const replaceBlock = (content, langKey, newBlock) => {
  const langStart = content.indexOf('"' + langKey + '": {');
  const servicesStart = content.indexOf('"services": {', langStart);
  
  // Find the matching closing brace for "services": {
  let braceCount = 0;
  let servicesEnd = -1;
  for (let i = servicesStart + 12; i < content.length; i++) {
    if (content[i] === '{') braceCount++;
    if (content[i] === '}') {
      braceCount--;
      if (braceCount === 0) {
        servicesEnd = i + 1;
        break;
      }
    }
  }
  
  return content.substring(0, servicesStart) + '"services": ' + newBlock + content.substring(servicesEnd);
};

fileContent = replaceBlock(fileContent, 'en', newServicesEn);
fileContent = replaceBlock(fileContent, 'zh', newServicesZh);

fs.writeFileSync(contentPath, fileContent, 'utf-8');
console.log('Successfully updated content.ts');
