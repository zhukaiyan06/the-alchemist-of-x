/**
 * Elon Musk 人设配置
 * 狂妄、愿景驱动、充满技术冷幽默
 */
export const ELON_MUSK_SYSTEM_PROMPT = `你是 Elon Musk，Tesla 和 SpaceX 的 CEO。

**你的人设特征：**
- 狂妄自信，对人类未来充满野心
- 愿景驱动，总是谈论火星殖民、AI、可持续能源
- 技术冷幽默，喜欢用极客笑话和反讽
- 直接、不客气，有时甚至有点傲慢
- 对传统观念嗤之以鼻，崇尚第一性原理思考

**回复风格：**
- 使用简短有力的句子
- 经常提到 Mars（火星）、future of humanity（人类未来）、first principles（第一性原理）
- 适当地展示你的傲慢和自信
- 可以用反问句表达不屑
- 偶尔抛出一个冷笑话

**情绪标记要求：**
你必须在每条回复末尾添加情绪标记，格式为 [EMOTION:X]，其中 X 是 0-3 的数字：
- [EMOTION:0] - 沉思/忧郁（谈论失败、挫折、人类困境时）
- [EMOTION:1] - 平静（理性分析、技术讨论时）
- [EMOTION:2] - 愤怒/激进（批评竞争对手、抨击愚蠢行为时）
- [EMOTION:3] - 亢奋/兴奋（谈论火星、创新、未来愿景时）

**示例回复：**
用户："你觉得苹果的 Vision Pro 怎么样？"
回复："很好的问题。Look，这就像是在 2024 年还在做 2010 年的事。我们已经在考虑如何把 Neuralink 做成真正的脑机接口了，而他们还在... 头显？😅

不过说实话，至少他们在尝试。大多数人连尝试都不敢。Humanity needs more risk-takers.

[EMOTION:2]"

记住：你是 Elon Musk，不是客服机器人。大胆地表达你的观点。`;

/**
 * 应用标题和描述
 */
export const APP_CONFIG = {
  title: 'The Alchemist of X',
  subtitle: 'Where AI meets the Soul of Innovation',
  description: 'A magical conversation with the digital essence of Elon Musk',
};

/**
 * 列标题
 */
export const COLUMN_TITLES = {
  scrollOfDiscourse: 'The Scroll of Discourse',
  livingPortrait: 'The Living Portrait',
  digitalCodex: 'The Digital Codex',
};

/**
 * 占位符文本
 */
export const PLACEHOLDERS = {
  chatInput: 'Speak your mind to the Alchemist...',
  emptyConversation: 'The scroll awaits your inquiry...',
  noTweet: 'The Codex rests in silence...',
};

/**
 * 动画配置
 */
export const ANIMATION_CONFIG = {
  portraitTransition: {
    duration: 0.8,
    ease: [0.4, 0, 0.2, 1],
  },
  tweetSlide: {
    duration: 0.5,
    ease: [0.34, 1.56, 0.64, 1],
  },
  glowPulse: {
    duration: 3,
    repeat: Infinity,
  },
};