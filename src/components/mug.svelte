<!-- The glass mug from the favicon, with the code braces as steam.
     effects.ts drives it: --lean tilts the steam toward the pointer, clicks take a sip,
     and --y on the drink sets how full it is, from the time in Naga City. -->
<script lang="ts">
    import { drinkY } from '../lib/mug'

    let { level = 0.7 }: { level?: number } = $props()
    const y = drinkY(level)
</script>

<div class="holder">
    <button class="mug" type="button" data-mug aria-label="Take a sip of Jon's ube latte">
        <svg viewBox="0 0 440 440" aria-hidden="true">
            <defs>
                <clipPath id="mug-inside"><path d="M92 196h220v62a96 96 0 0 1-96 96h-28a96 96 0 0 1-96-96z" /></clipPath>
                <linearGradient id="mug-glass" x1="0" x2="1">
                    <stop offset="0" stop-color="#fff" stop-opacity=".55" />
                    <stop offset=".5" stop-color="#fff" stop-opacity=".16" />
                    <stop offset="1" stop-color="#fff" stop-opacity=".4" />
                </linearGradient>
                <linearGradient id="mug-drink" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0" stop-color="#8a5a3c" />
                    <stop offset=".12" style="stop-color: var(--drink)" />
                    <stop offset="1" style="stop-color: var(--drink-deep)" />
                </linearGradient>
                <filter id="mug-soft"><feGaussianBlur stdDeviation="10" /></filter>
            </defs>
            <ellipse class="shadow" cx="206" cy="372" rx="130" ry="14" filter="url(#mug-soft)" />
            <g class="steam left"><path d="M168 46c-14 0-19 7-19 19v24c0 10-5 15-14 15 9 0 14 5 14 15v24c0 12 5 19 19 19" /></g>
            <g class="steam right"><path d="M240 46c14 0 19 7 19 19v24c0 10 5 15 14 15-9 0-14 5-14 15v24c0 12-5 19-19 19" /></g>
            <g clip-path="url(#mug-inside)">
                <g class="drink" data-drink style:--y="{y}px">
                    <rect x="80" y="0" width="250" height="170" fill="url(#mug-drink)" />
                    <ellipse cx="202" cy="0" rx="112" ry="7" style="fill: var(--foam)" opacity=".75" />
                </g>
            </g>
            <path class="handle" d="M312 214h20a40 40 0 0 1 0 80h-26" />
            <path class="handle tint" d="M312 214h20a40 40 0 0 1 0 80h-26" />
            <path class="body" d="M92 196h220v62a96 96 0 0 1-96 96h-28a96 96 0 0 1-96-96z" fill="url(#mug-glass)" />
            <ellipse class="rim" cx="202" cy="196" rx="110" ry="9" />
            <path class="gleam" d="M112 214v40a80 80 0 0 0 40 70" />
            <path class="gleam small" d="M290 222v20" />
        </svg>
    </button>
    <p class="sip" data-sip aria-live="polite"></p>
</div>

<style>
    .holder {
        position: relative;
    }
    .mug {
        display: block;
        width: 100%;
        border-radius: 40px;
        transition: translate 0.4s ease-out;
        translate: var(--px, 0) var(--py, 0);
        -webkit-tap-highlight-color: transparent;
    }
    svg {
        display: block;
        width: 100%;
        height: auto;
        overflow: visible;
    }
    .shadow {
        fill: var(--drink-deep);
        opacity: 0.18;
    }
    .steam {
        transform-box: fill-box;
        transform-origin: 50% 100%;
        transform: translateX(calc(var(--lean, 0) * 16px)) skewX(calc(var(--lean, 0) * -16deg));
        transition: transform 0.6s var(--spring);
    }
    .steam path {
        fill: none;
        stroke: var(--accent);
        stroke-width: 7;
        stroke-linecap: round;
        stroke-linejoin: round;
        animation: rise 4.2s ease-in-out infinite;
    }
    .steam.right path {
        animation-delay: -2.1s;
    }
    @keyframes rise {
        0% {
            transform: translateY(18px);
            opacity: 0;
        }
        25% {
            opacity: 1;
        }
        70% {
            opacity: 0.9;
        }
        100% {
            transform: translateY(-30px);
            opacity: 0;
        }
    }
    .drink {
        transform: translateY(var(--y));
        transition: transform 0.7s var(--spring);
    }
    .handle {
        fill: none;
        stroke: rgb(255 255 255 / 0.75);
        stroke-width: 20;
        stroke-linecap: round;
    }
    .handle.tint {
        stroke: rgb(120 90 70 / 0.22);
    }
    .body {
        stroke: rgb(255 255 255 / 0.95);
        stroke-width: 3;
    }
    .rim {
        fill: none;
        stroke: rgb(255 255 255 / 0.95);
        stroke-width: 3;
    }
    .gleam {
        fill: none;
        stroke: #fff;
        stroke-width: 7;
        stroke-linecap: round;
        opacity: 0.85;
    }
    .gleam.small {
        stroke-width: 5;
        opacity: 0.6;
    }
    /* In the dark theme a white glass outline would glare, so soften it */
    :global([data-theme='dark']) .body,
    :global([data-theme='dark']) .rim {
        stroke: rgb(255 255 255 / 0.55);
    }
    :global([data-theme='dark']) .gleam {
        opacity: 0.45;
    }
    .sip {
        position: absolute;
        left: 0;
        right: 0;
        bottom: -4px;
        text-align: center;
        font-size: var(--text-sm);
        color: var(--ink-3);
        min-height: 1.5em;
    }
</style>
