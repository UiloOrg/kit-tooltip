import { mount } from '@vue/test-utils';
import { describe, expect, it } from 'vitest';

import UTooltip from '../src/UTooltip.vue';

const options = { global: { stubs: { teleport: true } } };

describe('UTooltip', () => {
  it('悬浮显示提示并在移出后隐藏', async () => {
    const wrapper = mount(UTooltip, {
      ...options,
      props: { content: '查看详情' },
      slots: { default: '<button type="button">版本</button>' },
    });
    const trigger = wrapper.find('.u-tooltip__trigger');
    await trigger.trigger('mouseenter');
    await wrapper.vm.$nextTick();
    expect(wrapper.find('[role="tooltip"]').text()).toBe('查看详情');
    expect(trigger.attributes('aria-describedby')).toBeDefined();

    await trigger.trigger('mouseleave');
    expect(wrapper.find('[role="tooltip"]').exists()).toBe(false);
    expect(trigger.attributes('aria-describedby')).toBeUndefined();
  });

  it('聚焦显示、Esc 关闭', async () => {
    const wrapper = mount(UTooltip, {
      ...options,
      props: { content: '说明' },
      slots: { default: '<button type="button">按钮</button>' },
    });
    const trigger = wrapper.find('.u-tooltip__trigger');
    await trigger.trigger('focusin');
    await wrapper.vm.$nextTick();
    expect(wrapper.find('[role="tooltip"]').exists()).toBe(true);
    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }));
    await wrapper.vm.$nextTick();
    expect(wrapper.find('[role="tooltip"]').exists()).toBe(false);
  });

  it('禁用时不显示', async () => {
    const wrapper = mount(UTooltip, {
      ...options,
      props: { content: '说明', disabled: true },
      slots: { default: '<button type="button">按钮</button>' },
    });
    await wrapper.find('.u-tooltip__trigger').trigger('mouseenter');
    await wrapper.vm.$nextTick();
    expect(wrapper.find('[role="tooltip"]').exists()).toBe(false);
  });
});

describe('inline 预览', () => {
  it('同时展示触发元素与气泡', () => {
    const wrapper = mount(UTooltip, { props: { inline: true, content: '说明' } });
    expect(wrapper.find('[role="tooltip"]').text()).toBe('说明');
    expect(wrapper.find('.u-tooltip__trigger.is-inline').exists()).toBe(true);
    wrapper.unmount();
  });
});
