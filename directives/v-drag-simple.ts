import {useEventListener} from "@vueuse/core";
import type {DirectiveBinding} from "vue";

export const vDrag = {
    mounted(el: HTMLElement, binding: DirectiveBinding) {
        if(!binding.value || typeof binding.value !== 'object') {
            console.error('v-drag 指令需要一个配置对象作为参数');
            return;
        }
        const {
            onStart = () => {},
            onDragging = () => {},
            onEnd = () => {},
            moveEl,
            direction = {
                left: true,
                top: true,
                right: false,
                bottom: false
            }
        } = binding.value;
        if (!moveEl) return;
        const targetEl = document.querySelector(moveEl);
        let isDragging = false;
        useEventListener(el, 'mousedown', e => {
            e.preventDefault();
            e.stopPropagation();
            isDragging = true;
            const {startX, startY} = {startX: e.clientX, startY: e.clientY};
            onStart(e, {startX, startY});
        });

        useEventListener(window, 'mousemove', e => {
            e.preventDefault();
            e.stopPropagation();
            if (!isDragging) return;

            const {left, top, width, height} = targetEl.getBoundingClientRect();

            const moveX = direction.left
                ? Math.min(width, Math.max(0, e.clientX - left))
                : Math.min(width, Math.max(0, width - (e.clientX - left)));

            const moveY = direction.top
                ? Math.min(height, Math.max(0, e.clientY - top))
                : Math.min(height, Math.max(0, height - (e.clientY - top)));

            const percentX = (moveX / width) * 100;
            const percentY = (moveY / height) * 100;

            onDragging(e, {
                percentX,
                percentY
            });
        });

        useEventListener(window, 'mouseup', e => {
            e.preventDefault();
            e.stopPropagation();
            if (!isDragging) return;
            isDragging = false;
            onEnd(e);
        });
    }
};