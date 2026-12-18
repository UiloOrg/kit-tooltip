import { mount } from '@vue/test-utils';
import { h } from 'vue';
import { describe, expect, it, vi } from 'vitest';

import { UiloConfigProvider } from '@uilo/kit-config';

import { UTooltip } from '../src';

const options = { global: { stubs: { teleport: true } } };

describe('UTooltip', () => {
  it('全局 componentsDefault 的 update:open 处理器会执行', async () => {
    const update = vi.fn();
    const wrapper = mount(UiloConfigProvider, {
      props: {
        config: { componentsDefault: { UTooltip: { events: { 'update:open': update } } } },
      },
      slots: { default: () => h(UTooltip, { content: '提示' }, { default: () => '触发' }) },
    });
    const trigger = wrapper.find('.u-tooltip__trigger');
    await trigger.trigger('mouseenter');
    expect(update).toHaveBeenCalledWith(true);
  });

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

  it('失焦时关闭提示', async () => {
    const wrapper = mount(UTooltip, {
      ...options,
      props: { content: '说明' },
      slots: { default: '<button type="button">按钮</button>' },
    });
    const trigger = wrapper.find('.u-tooltip__trigger');
    await trigger.trigger('focusin');
    await wrapper.vm.$nextTick();
    expect(wrapper.find('[role="tooltip"]').exists()).toBe(true);
    await trigger.trigger('focusout');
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

  it('切换为禁用时关闭已打开的提示', async () => {
    const wrapper = mount(UTooltip, {
      ...options,
      props: { content: '说明' },
      slots: { default: '<button type="button">按钮</button>' },
    });
    await wrapper.find('.u-tooltip__trigger').trigger('mouseenter');
    await wrapper.vm.$nextTick();
    expect(wrapper.find('[role="tooltip"]').exists()).toBe(true);
    await wrapper.setProps({ disabled: true });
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

  it('支持打开与关闭延迟', async () => {
    const wrapper = mount(UTooltip, {
      ...options,
      props: { content: '延迟说明', openDelay: 200, closeDelay: 100 },
      slots: { default: '<button type="button">按钮</button>' },
    });
    const trigger = wrapper.find('.u-tooltip__trigger');
    await trigger.trigger('mouseenter');
    expect(wrapper.find('[role="tooltip"]').exists()).toBe(false);
    await vi.waitFor(() => expect(wrapper.find('[role="tooltip"]').exists()).toBe(true), {
      timeout: 3000,
    });
    await trigger.trigger('mouseleave');
    expect(wrapper.find('[role="tooltip"]').exists()).toBe(true);
    await vi.waitFor(() => expect(wrapper.find('[role="tooltip"]').exists()).toBe(false), {
      timeout: 3000,
    });
    wrapper.unmount();
  });

  it('点击触发切换，并在外部按下时关闭', async () => {
    const wrapper = mount(UTooltip, {
      ...options,
      props: { content: '点击说明', trigger: 'click' },
      slots: { default: '<button type="button">按钮</button>' },
    });
    const trigger = wrapper.find('.u-tooltip__trigger');
    await trigger.trigger('click');
    await wrapper.vm.$nextTick();
    expect(wrapper.find('[role="tooltip"]').exists()).toBe(true);
    document.body.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true }));
    await wrapper.vm.$nextTick();
    expect(wrapper.find('[role="tooltip"]').exists()).toBe(false);
  });

  it('受控 open 与箭头', async () => {
    const wrapper = mount(UTooltip, {
      ...options,
      props: { content: '受控说明', open: true, placement: 'bottom-start' },
      slots: { default: '<button type="button">按钮</button>' },
    });
    await wrapper.vm.$nextTick();
    expect(wrapper.find('[role="tooltip"]').exists()).toBe(true);
    expect(wrapper.find('.u-tooltip__arrow').exists()).toBe(true);
    expect(wrapper.find('[role="tooltip"]').classes()).toContain('is-bottom');
    await wrapper.setProps({ open: false });
    expect(wrapper.find('[role="tooltip"]').exists()).toBe(false);
  });
});

describe('定位与箭头', () => {
  it('按 placement 对齐并输出箭头偏移', async () => {
    const widthSpy = vi.spyOn(HTMLElement.prototype, 'offsetWidth', 'get').mockReturnValue(120);
    const heightSpy = vi.spyOn(HTMLElement.prototype, 'offsetHeight', 'get').mockReturnValue(40);
    const wrapper = mount(UTooltip, {
      ...options,
      props: { content: '定位说明', placement: 'bottom-start' },
      slots: { default: '<button type="button">按钮</button>' },
      attachTo: document.body,
    });
    const trigger = wrapper.find('.u-tooltip__trigger').element as HTMLElement;
    vi.spyOn(trigger, 'getBoundingClientRect').mockReturnValue({
      left: 100,
      top: 100,
      right: 180,
      bottom: 120,
      width: 80,
      height: 20,
      x: 100,
      y: 100,
      toJSON: () => ({}),
    } as DOMRect);

    await wrapper.find('.u-tooltip__trigger').trigger('mouseenter');
    await vi.waitFor(() => {
      const bubble = wrapper.find('[role="tooltip"]');
      expect(bubble.exists()).toBe(true);
      expect((bubble.element as HTMLElement).style.left).toBe('100px');
    });
    const bubble = wrapper.find('[role="tooltip"]');
    expect((bubble.element as HTMLElement).style.top).toBe('128px');
    expect(bubble.classes()).toContain('is-bottom');
    expect((wrapper.find('.u-tooltip__arrow').element as HTMLElement).style.left).toBe('40px');

    wrapper.unmount();
    widthSpy.mockRestore();
    heightSpy.mockRestore();
  });
});
