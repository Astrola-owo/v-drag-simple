import { Directive } from 'vue';

declare module 'vue' {
    interface Directives {
        drag: Directive;
    }
}

export interface DragBinding {
    moveEl: string;
    direction?: {
        left: boolean;
        top: boolean;
        right: boolean;
        bottom: boolean;
    };
    onStart?: (e: MouseEvent) => void;
    onDragging?: (e: MouseEvent, percent: { percentX: number, percentY: number }) => void;
    onEnd?: (e: MouseEvent) => void;
}
