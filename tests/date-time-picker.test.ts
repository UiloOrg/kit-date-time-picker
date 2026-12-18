import { enableAutoUnmount, mount } from '@vue/test-utils';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { nextTick } from 'vue';

import { UDateTimePicker } from '../src';

enableAutoUnmount(afterEach);

const base = new Date(2026, 5, 15, 9, 30);

const mountPicker = (props: Record<string, unknown> = {}, slots: Record<string, string> = {}) =>
  mount(UDateTimePicker, {
    props: {
      modelValue: base,
      placeholder: '选择日期时间',
      hourLabel: '小时',
      minuteLabel: '分钟',
      ...props,
    },
    attachTo: document.body,
    slots,
  });

const openPicker = async (wrapper: ReturnType<typeof mountPicker>): Promise<void> => {
  await wrapper.find('.u-popover__trigger').trigger('click');
  await nextTick();
  await nextTick();
};

describe('UDateTimePicker', () => {
  it('按格式展示日期时间', () => {
    const wrapper = mountPicker();
    const input = wrapper.find('.u-date-time-picker__input').element as HTMLInputElement;
    expect(input.value).toBe('2026-06-15 09:30');
  });

  it('同一面板内渲染日历与时间列', async () => {
    const wrapper = mountPicker();
    await openPicker(wrapper);
    const panel = document.querySelector('.u-date-time-picker__panel');
    expect(panel?.querySelector('.u-calendar')).toBeTruthy();
    expect(panel?.querySelector('.u-time-columns')).toBeTruthy();
    expect(document.querySelectorAll('.u-date-picker, .u-time-picker')).toHaveLength(0);
  });

  it('选择日期保留已选时间', async () => {
    const wrapper = mountPicker();
    await openPicker(wrapper);
    document.querySelector<HTMLElement>('[data-date="2026-06-20"]')?.click();
    await nextTick();
    const value = wrapper.emitted('update:modelValue')?.at(-1)?.[0] as Date;
    expect(value).toBeInstanceOf(Date);
    expect(value.getDate()).toBe(20);
    expect(value.getHours()).toBe(9);
    expect(value.getMinutes()).toBe(30);
  });

  it('选择时间保留已选日期', async () => {
    const wrapper = mountPicker();
    await openPicker(wrapper);
    const hours = document.querySelectorAll<HTMLElement>(
      '.u-time-columns__column[data-key="hours"] .u-time-columns__option',
    );
    hours[10]?.click();
    await nextTick();
    const value = wrapper.emitted('update:modelValue')?.at(-1)?.[0] as Date;
    expect(value.getDate()).toBe(15);
    expect(value.getHours()).toBe(10);
    expect(value.getMinutes()).toBe(30);
  });

  it('format 含 ss 时渲染秒列', async () => {
    const wrapper = mountPicker({ format: 'yyyy-MM-dd HH:mm:ss' });
    await openPicker(wrapper);
    expect(document.querySelector('.u-time-columns__column[data-key="seconds"]')).toBeTruthy();
  });

  it('清空发出 null 与 clear', async () => {
    const wrapper = mountPicker({ clearable: true });
    await wrapper.find('.u-date-time-picker__clear').trigger('click');
    expect(wrapper.emitted('update:modelValue')?.at(-1)).toEqual([null]);
    expect(wrapper.emitted('clear')).toHaveLength(1);
  });

  it('禁用时不可展开', async () => {
    const wrapper = mountPicker({ disabled: true });
    await wrapper.find('.u-popover__trigger').trigger('click');
    await nextTick();
    expect(wrapper.find('.u-date-time-picker__input').attributes('aria-expanded')).toBe('false');
  });

  it('透传内部 popover 标题插槽', async () => {
    const wrapper = mountPicker({}, { 'sub-component-popover-title': '面板标题' });
    await openPicker(wrapper);
    expect(document.querySelector('.u-popover__title')?.textContent?.trim()).toBe('面板标题');
  });

  it('透传内部日历 props', async () => {
    const wrapper = mountPicker({
      subComponents: { calendar: { props: { showWeekNumbers: true } } },
    });
    await openPicker(wrapper);
    expect(document.querySelectorAll('.u-calendar__week-number')).toHaveLength(6);
  });

  it('打开时发出 visibleChange', async () => {
    const wrapper = mountPicker();
    await wrapper.find('.u-date-time-picker__input').trigger('keydown', { key: 'ArrowDown' });
    await nextTick();
    expect(wrapper.emitted('visibleChange')?.at(-1)).toEqual([true]);
  });

  it('今天与现在按钮保留另一部分', async () => {
    const wrapper = mountPicker({ showToday: true, showNow: true });
    await openPicker(wrapper);
    const buttons = [...document.querySelectorAll<HTMLElement>('.u-date-time-picker__action')];
    buttons[0]?.click();
    await nextTick();
    const todayValue = wrapper.emitted('update:modelValue')?.at(-1)?.[0] as Date;
    const today = new Date();
    expect(todayValue.getDate()).toBe(today.getDate());
    expect(todayValue.getHours()).toBe(9);

    buttons[1]?.click();
    await nextTick();
    const nowValue = wrapper.emitted('update:modelValue')?.at(-1)?.[0] as Date;
    expect(nowValue.getHours()).toBe(new Date().getHours());
  });

  it('needConfirm 选择后确认才提交', async () => {
    const wrapper = mountPicker({ needConfirm: true });
    await openPicker(wrapper);
    document.querySelector<HTMLElement>('[data-date="2026-06-20"]')?.click();
    await nextTick();
    expect(wrapper.emitted('update:modelValue')).toBeUndefined();
    document.querySelector<HTMLElement>('.u-date-time-picker__action--primary')?.click();
    await nextTick();
    const value = wrapper.emitted('update:modelValue')?.at(-1)?.[0] as Date;
    expect(value.getDate()).toBe(20);
  });

  it('日期与时间都可 Tab 聚焦', async () => {
    const wrapper = mountPicker();
    await openPicker(wrapper);
    expect(document.querySelector('.u-calendar__grid [tabindex="0"]')).toBeTruthy();
    expect(document.querySelector('.u-time-columns__list')?.getAttribute('tabindex')).toBe('0');
  });

  it('hourStep 过滤小时选项', async () => {
    const wrapper = mountPicker({ hourStep: 2 });
    await openPicker(wrapper);
    expect(
      document.querySelectorAll(
        '.u-time-columns__column[data-key="hours"] .u-time-columns__option',
      ),
    ).toHaveLength(12);
  });

  it('secondStep 过滤秒选项', async () => {
    const wrapper = mountPicker({ format: 'yyyy-MM-dd HH:mm:ss', secondStep: 10 });
    await openPicker(wrapper);
    expect(
      document.querySelectorAll(
        '.u-time-columns__column[data-key="seconds"] .u-time-columns__option',
      ),
    ).toHaveLength(6);
  });

  it('disabledHours 禁用小时', async () => {
    const wrapper = mountPicker({ disabledHours: (): number[] => [0, 1, 2] });
    await openPicker(wrapper);
    const hours = document.querySelectorAll<HTMLElement>(
      '.u-time-columns__column[data-key="hours"] .u-time-columns__option',
    );
    expect(hours[0]?.getAttribute('aria-disabled')).toBe('true');
  });

  it('defaultTime 作为空值时间基准', async () => {
    const wrapper = mountPicker({ modelValue: null, defaultTime: '08:30' });
    await openPicker(wrapper);
    const hours = document.querySelectorAll<HTMLElement>(
      '.u-time-columns__column[data-key="hours"] .u-time-columns__option',
    );
    hours[10]?.click();
    await nextTick();
    const value = wrapper.emitted('update:modelValue')?.at(-1)?.[0] as Date;
    expect(value.getHours()).toBe(10);
    expect(value.getMinutes()).toBe(30);
  });

  it('sheet 模式按分段标题展示标签页并可取消关闭', async () => {
    const wrapper = mountPicker({
      mobileMode: 'sheet',
      dateLabel: '日期',
      timeLabel: '时间',
    });
    const vm = wrapper.vm as unknown as {
      root: HTMLElement | null;
      subComponents: { drawer: unknown };
    };
    expect(vm.root).toBeInstanceOf(HTMLElement);
    expect(vm.subComponents.drawer).toBeTruthy();
    await wrapper.find('.u-popover__trigger').trigger('click');
    const drawer = await vi.waitFor(() => {
      const element = document.querySelector<HTMLElement>('.u-drawer');
      expect(element).not.toBeNull();
      return element!;
    });
    const tabs = await vi.waitFor(() => {
      const items = drawer.querySelectorAll<HTMLElement>('.u-date-time-picker__tab');
      expect(items).toHaveLength(2);
      return items;
    });
    expect(tabs[0]?.textContent?.trim()).toBe('日期');
    expect(tabs[1]?.textContent?.trim()).toBe('时间');
    tabs[1]?.click();
    await nextTick();
    expect(tabs[1]?.getAttribute('aria-selected')).toBe('true');
    const cancel = drawer.querySelector<HTMLElement>('[data-uilo-drawer-action="cancel"]');
    expect(cancel).not.toBeNull();
    cancel!.click();
    await nextTick();
    expect(wrapper.emitted('update:modelValue')).toBeUndefined();
    expect(wrapper.find('.u-date-time-picker__input').attributes('aria-expanded')).toBe('false');
  });

  it('modelValue 变化时同步草稿与展示', async () => {
    const wrapper = mountPicker();
    await wrapper.setProps({ modelValue: new Date(2026, 6, 20, 10, 45) });
    await nextTick();
    expect((wrapper.find('.u-date-time-picker__input').element as HTMLInputElement).value).toBe(
      '2026-07-20 10:45',
    );
  });

  it('切换为 sheet 模式时关闭已打开面板', async () => {
    const wrapper = mountPicker({ mobileMode: 'popover' });
    const input = wrapper.find('.u-date-time-picker__input');
    await input.trigger('keydown', { key: 'ArrowDown' });
    await nextTick();
    expect(input.attributes('aria-expanded')).toBe('true');
    await wrapper.setProps({ mobileMode: 'sheet' });
    await nextTick();
    expect(input.attributes('aria-expanded')).toBe('false');
  });

  it('打开后按 Escape 关闭面板', async () => {
    const wrapper = mountPicker();
    const input = wrapper.find('.u-date-time-picker__input');
    await input.trigger('keydown', { key: 'ArrowDown' });
    await nextTick();
    expect(input.attributes('aria-expanded')).toBe('true');
    await input.trigger('keydown', { key: 'Escape' });
    await nextTick();
    expect(input.attributes('aria-expanded')).toBe('false');
  });

  it('日历切换月份触发内部 panelChange 处理', async () => {
    const wrapper = mountPicker();
    await openPicker(wrapper);
    const grid = await vi.waitFor(() => {
      const element = document.querySelector<HTMLElement>('.u-calendar__grid');
      expect(element).not.toBeNull();
      return element!;
    });
    const titleBefore = document.querySelector('.u-calendar__title')?.textContent?.trim();
    grid.dispatchEvent(new KeyboardEvent('keydown', { key: 'PageDown', bubbles: true }));
    await nextTick();
    const titleAfter = document.querySelector('.u-calendar__title')?.textContent?.trim();
    expect(titleBefore).toBeTruthy();
    expect(titleAfter).not.toBe(titleBefore);
  });

  it('暴露根元素、内部组件实例与 open/close', async () => {
    const disabled = mountPicker({ disabled: true });
    const disabledVm = disabled.vm as unknown as {
      root: HTMLElement | null;
      subComponents: { popover: unknown; drawer: unknown };
      open: () => void;
    };
    expect(disabledVm.root).toBeInstanceOf(HTMLElement);
    expect(disabledVm.subComponents.popover).toBeTruthy();
    expect(disabledVm.subComponents.drawer).toBeNull();
    disabledVm.open();
    await nextTick();
    expect(disabled.find('.u-date-time-picker__input').attributes('aria-expanded')).toBe('false');

    const wrapper = mountPicker();
    const vm = wrapper.vm as unknown as {
      root: HTMLElement | null;
      subComponents: { popover: unknown; drawer: unknown };
      open: () => void;
      close: () => void;
    };
    expect(vm.root).toBeInstanceOf(HTMLElement);
    expect(vm.subComponents.popover).toBeTruthy();
    vm.open();
    await nextTick();
    expect(wrapper.find('.u-date-time-picker__input').attributes('aria-expanded')).toBe('true');
    vm.close();
    await nextTick();
    expect(wrapper.find('.u-date-time-picker__input').attributes('aria-expanded')).toBe('false');
  });
});
