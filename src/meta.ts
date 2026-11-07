/** 组件元信息，供文档生成器读取。 */
export const meta = {
  name: 'UTooltip',
  category: 'overlay',
  since: '0.1.0',
  i18n: {
    'zh-CN': {
      title: '文字提示',
      description: '悬浮或聚焦时显示简短说明，浮层挂载到 body 并按触发元素定位。',
    },
    'en-US': {
      title: 'Tooltip',
      description:
        'Short hint on hover or focus, teleported to the body and positioned against the trigger.',
    },
  },
} as const;
