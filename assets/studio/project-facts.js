/* TODO: confirm individual roles for Afterimage and Courtyard Archive, and tools for Spatial Rights. */
const portfolioProjects = {
  "game-motion": [
    "角色动作设计",
    "Character animator",
    "Blender",
    "完成阿蓝与狼的 45 秒动作短片。",
    "A 45-second character animation featuring Alan and a wolf."
  ],
  "lightsout": [
    "个人 Demo 制作",
    "Solo developer",
    "Unreal Engine 5.9 · Blueprint · Niagara",
    "把点灯、近战与暴雨守灯设计成可玩的第三人称流程。",
    "A playable third-person loop of relighting, melee combat and protecting fires in a storm."
  ],
  "aiwork": [
    "生成式视觉设计",
    "Generative visual designer",
    "Three.js · Claude",
    "用代码生成一只能旋转、拆解与复原的机械水母。",
    "A generative jellyfish that can be rotated, disassembled and reassembled."
  ],
  "memory": [
    "个人项目创作",
    "Independent creator",
    "TouchDesigner",
    "把照片碎片、重复问答与隧道影像串成一次互动体验。",
    "An interactive installation connects photo fragments, repeated questions and a tunnel film."
  ],
  "zhixu": [
    "移动端交互设计",
    "Mobile interaction designer",
    "Figma",
    "将知识、工具和提示词整合成可点击的移动端原型。",
    "A mobile prototype connects knowledge, tools and prompts."
  ],
  "afterimage": [
    "",
    "",
    "Unity 2D · C#",
    "完成围绕 AI 队友展开的 Game Jam 叙事解谜作品。",
    "A Game Jam narrative puzzle built around an AI teammate."
  ],
  "growingpains": [
    "独立游戏设计",
    "Independent game designer",
    "Unreal Engine · Blender",
    "将校园压力转化为可探索的叙事游戏场景。",
    "An explorable narrative game environment about school pressure."
  ],
  "archive": [
    "",
    "",
    "Figma",
    "将马家大院的建筑结构整理成可阅读的图解档案。",
    "An illustrated archive explains the structure of a Yunnan courtyard."
  ],
  "spatialrights": [
    "主设计师",
    "Lead designer",
    "",
    "将空间权利研究转化为三个 VR 场景与实体展示。",
    "Three VR spaces and a physical exhibition interpret research on spatial rights."
  ]
};
function projectFacts(key, language) {
  const [zhRole,enRole,tools,zhResult,enResult] = portfolioProjects[key];
  const en=language==='en', role=en?enRole:zhRole;
  return `<span class="project-facts">${role?`<small>${en?'Role':'我的角色'} · ${role}</small>`:''}${tools?`<small>${en?'Tools':'工具'} · ${tools}</small>`:''}<span>${en?enResult:zhResult}</span></span>`;
}
