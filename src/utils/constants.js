export const MIC_ICON = '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="8" y="1" width="8" height="11" rx="4" fill="currentColor"/><path d="M12 14C14.7614 14 17 11.7614 17 9V7C17 4.23858 14.7614 2 12 2C9.23858 2 7 4.23858 7 7V9C7 11.7614 9.23858 14 12 14Z" fill="currentColor"/><path d="M12 17C8.13401 17 5 13.866 5 10V8H3V10C3 14.9706 7.02944 19 12 19C16.9706 19 21 14.9706 21 10V8H18V10C18 13.866 15.866 17 12 17Z" fill="currentColor"/><rect x="11" y="19" width="2" height="3" fill="currentColor"/></svg>';

export const XUNFEI_CONFIG = {
  APP_ID: '8fa55941',
  API_KEY: 'fede77635ab2b7fdba644d99e8c5553f',
  API_SECRET: 'ZTM2MGI3MTRjZDFkNDIxZGUxZDNlODk0',
  WS_URL: 'wss://iat-api.xfyun.cn/v2/iat',
  HOST: 'iat-api.xfyun.cn',
};

export let scenes = [
  { id: 1, name: '价格异议', goal: '处理客户嫌贵问题', opening: '这个价格有点超出我的预算了，能不能再优惠一些？' },
  { id: 2, name: '竞品对比', goal: '突出自身产品优势', opening: '我看过其他公司的产品，他们的价格比你们便宜很多，你们有什么优势？' },
  { id: 3, name: '续约沟通', goal: '引导客户完成续约', opening: '我们的合同快到期了，我在考虑要不要续约，你们能给我什么理由？' },
];

export let personas = [
  { id: 1, name: '多疑型', tone: '质疑、谨慎、慢热' },
  { id: 2, name: '匆忙型', tone: '急躁、简短、不耐烦' },
  { id: 3, name: '犹豫型', tone: '友好、纠结、难下决定' },
];

export const SCENES = () => scenes;

export const PERSONAS = () => personas;

export const addScene = (scene) => {
  const newScene = {
    id: Date.now(),
    name: scene.name,
    goal: scene.goal,
    opening: scene.opening || '您好'
  };
  scenes = [...scenes, newScene];
  return newScene;
};

export const deleteScene = (id) => {
  scenes = scenes.filter(s => s.id !== id);
};

export const updateScene = (id, updatedScene) => {
  scenes = scenes.map(s => s.id === id ? { ...s, ...updatedScene } : s);
};

export const addPersona = (persona) => {
  const newPersona = {
    id: Date.now(),
    name: persona.name,
    tone: persona.tone
  };
  personas = [...personas, newPersona];
  return newPersona;
};

export const deletePersona = (id) => {
  personas = personas.filter(p => p.id !== id);
};

export const updatePersona = (id, updatedPersona) => {
  personas = personas.map(p => p.id === id ? { ...p, ...updatedPersona } : p);
};
