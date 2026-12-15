import { fields } from '../../data/fields';

const titles:Record<string,string> = {
  math:'Mathematics', physics:'Physics', code:'Systems Design',
  map:'Cartography', llm:'Language Models', fp:'Functional Programming'
};

export const catalog = fields.map((field,i)=>({
  ...field,
  title:titles[field.key] ?? field.hand.replace(' —',''),
  number:[i+1,fields.length].map(n=>String(n).padStart(2,'0')).join(' / ')
}));
