import fs from 'fs';

let content = fs.readFileSync('src/content.ts', 'utf8');

const genericEn = `
          requirements: {
            title: 'Requirements',
            items: [
              'Placeholder requirement 1',
              'Placeholder requirement 2',
              'Placeholder requirement 3'
            ]
          },
          costs: {
            title: 'Application Costs',
            items: [
              { name: 'Attorney Fee', price: '$100 (Placeholder)' },
              { name: 'USCIS Filing Fee', price: '$100 (Placeholder)' }
            ]
          },
          documents: [
            {
              category: 'Required Documents',
              items: [
                'Placeholder document 1',
                'Placeholder document 2'
              ]
            }
          ]`;

const genericZh = `
          requirements: {
            title: '申请要求',
            items: [
              '要求占位符 1',
              '要求占位符 2',
              '要求占位符 3'
            ]
          },
          costs: {
            title: '在线申请费用',
            items: [
              { name: '律师费', price: '$100 (暂定)' },
              { name: '移民局的手续费', price: '$100 (暂定)' }
            ]
          },
          documents: [
            {
              category: '所需材料',
              items: [
                '材料占位符 1',
                '材料占位符 2'
              ]
            }
          ]`;

content = content.replace(/fullDescription: '(.*?)' \},/g, (match, p1) => {
  if (p1.includes('Comprehensive services for spouses')) return match;
  if (p1.includes('为美国公民的配偶提供全面的服务')) return match;
  
  const isEn = !p1.match(/[\u3400-\u9FBF]/); // Simple check for Chinese characters
  const addition = isEn ? genericEn : genericZh;
  
  return `fullDescription: '${p1}',${addition}
        },`;
});

fs.writeFileSync('src/content.ts', content);
console.log('Content updated successfully!');
