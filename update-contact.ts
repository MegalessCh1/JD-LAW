import fs from 'fs';

let content = fs.readFileSync('src/content.ts', 'utf8');

const newContactEn = `    "contact": {
      "title": "Contact Davidson Immigration",
      "intro1": "We strive to provide five-star service to every client, including maintaining close communication. Therefore, we have experienced paralegals acting as customer service to handle communication and promptly answer your questions.",
      "intro2": "Welcome to contact us using any of the methods below. Our customer service hours are Monday to Friday, 9:00 AM to 6:00 PM. If you need to contact us outside of working hours, please leave a message and we will reply during working hours.",
      "phoneLabel": "Phone",
      "phone": "(626) 215-0049",
      "emailLabel": "Email",
      "email": "jdimmigrationlaw@gmail.com",
      "videoConsultLabel": "Schedule a video consultation with a lawyer",
      "videoConsultLink": "#",
      "addressLabel": "Address",
      "address": "Los Angeles, CA. To avoid wasting your time when the lawyer has other arrangements, please be sure to make an appointment with customer service first.",
      "wechatLabel": "WeChat",
      "wechatId": "jdimmigration",
      "processTitle": "Our Working Process",
      "process": [
        { "title": "1. Schedule & Meet", "desc": "Contact us to schedule an initial consultation. We will meet to discuss your specific situation and goals." },
        { "title": "2. Strategy & Contract", "desc": "We formulate a tailored legal strategy, draft a clear contract, and agree on terms. Installment payment plans are available." },
        { "title": "3. Execution & Updates", "desc": "We diligently prepare and file your case. We strive to promptly answer all your messages and keep you updated every step of the way." },
        { "title": "4. Success & Follow-up", "desc": "We celebrate your success and provide guidance on your next steps as a U.S. resident or citizen." }
      ]
    }`;

const newContactZh = `    "contact": {
      "title": "联系戴维森移民",
      "intro1": "我们希望给每一位客户提供五星级服务，包括跟客户保持紧密的沟通。因此我们有经验丰富的律师助理作为客服来负责与客户的沟通，从而及时回复客户的问题。",
      "intro2": "欢迎使用任何以下的方式和我们联系。我们客服工作的时间是周一到周五早上9点到下午6点。如果您需要在我们工作以外的时间联系我们，请给我们留言，我们在工作的时间会回复您。",
      "phoneLabel": "电话",
      "phone": "(626) 215-0049",
      "emailLabel": "邮箱",
      "email": "jdimmigrationlaw@gmail.com",
      "videoConsultLabel": "与律师预约视频咨询",
      "videoConsultLink": "#",
      "addressLabel": "地址",
      "address": "Los Angeles, CA。为了避免您在律师有其他安排时前来导致浪费您的时间，请您务必先和客服预约时间。",
      "wechatLabel": "微信",
      "wechatId": "jdimmigration",
      "processTitle": "我们的服务流程",
      "process": [
        { "title": "1. 预约与面谈", "desc": "联系我们预约初步咨询。我们将与您面谈，深入交流并了解您的具体情况和移民目标。" },
        { "title": "2. 拟定合同与策略", "desc": "我们为您量身定制法律策略，拟定清晰的合同并签字确认。我们支持分期付款，减轻您的经济压力。" },
        { "title": "3. 尽心办理与沟通", "desc": "我们全力以赴为您准备和提交案件。在整个过程中，我们尽力做到有问必答，及时回复您的所有消息，让您随时了解进展。" },
        { "title": "4. 成功与后续支持", "desc": "我们与您共同庆祝成功，并为您作为美国居民或公民的下一步提供专业指导。" }
      ]
    }`;

// Replace EN contact
content = content.replace(/"contact": \{\s+"title": "Contact Us",[\s\S]*?"rights": "All rights reserved."/m, newContactEn + ',\n    "footer": {\n      "rights": "All rights reserved."');

// Replace ZH contact
content = content.replace(/"contact": \{\s+"title": "联系我们",[\s\S]*?"rights": "保留所有权利。"/m, newContactZh + ',\n    "footer": {\n      "rights": "保留所有权利。"');

fs.writeFileSync('src/content.ts', content);
console.log('Updated content.ts');
