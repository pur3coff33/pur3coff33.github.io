<!-- The glass mug from the favicon, with the code braces as steam.
     lib/mug.ts draws it in 3D on the canvas. The flat drawing is what shows until that loads,
     and stays when there's no WebGL. effects.ts takes the sips and sets how full it is. -->
<button class="mug" type="button" data-mug aria-label="Take a sip of Jon's ube latte">
    <svg viewBox="0 0 440 440" aria-hidden="true">
        <defs>
            <clipPath id="mug-inside"><path d="M92 196h220v62a96 96 0 0 1-96 96h-28a96 96 0 0 1-96-96z" /></clipPath>
        </defs>
        <path class="steam" d="M168 46c-14 0-19 7-19 19v24c0 10-5 15-14 15 9 0 14 5 14 15v24c0 12 5 19 19 19M240 46c14 0 19 7 19 19v24c0 10 5 15 14 15-9 0-14 5-14 15v24c0 12-5 19-19 19" />
        <g clip-path="url(#mug-inside)">
            <rect x="80" y="232" width="250" height="130" style="fill: var(--drink)" />
            <ellipse cx="202" cy="232" rx="112" ry="7" style="fill: var(--foam)" />
        </g>
        <path class="handle" d="M312 214h20a40 40 0 0 1 0 80h-26" />
        <path class="body" d="M92 196h220v62a96 96 0 0 1-96 96h-28a96 96 0 0 1-96-96z" />
    </svg>
    <canvas aria-hidden="true"></canvas>
</button>
<p class="sip" data-sip aria-live="polite"></p>

<style>
    /* Bigger than the oval it stands in (about.svelte), so the steam and handle can reach past the edge */
    .mug {
        position: absolute;
        left: -19%;
        top: -25%;
        width: 138%;
        height: 138%;
        border-radius: 40px;
        cursor: grab;
        /* Sideways drags turn the mug, up and down still scrolls the page */
        touch-action: pan-y;
        -webkit-tap-highlight-color: transparent;
        &:active {
            cursor: grabbing;
        }
    }
    canvas {
        position: absolute;
        inset: 0;
        width: 100%;
        height: 100%;
    }
    svg {
        position: absolute;
        left: -9.5%;
        top: -2.5%;
        width: 117%;
    }
    /* Set by lib/mug.ts while the 3D mug is running */
    .mug:global([data-live]) svg {
        visibility: hidden;
    }
    .steam,
    .handle,
    .body {
        fill: none;
        stroke-linecap: round;
        stroke-linejoin: round;
    }
    .steam {
        stroke: var(--accent);
        stroke-width: 7;
    }
    .handle {
        stroke: rgb(255 255 255 / 0.6);
        stroke-width: 18;
    }
    .body {
        fill: rgb(255 255 255 / 0.2);
        stroke: rgb(255 255 255 / 0.7);
        stroke-width: 3;
    }
    .sip {
        position: absolute;
        left: 0;
        right: 0;
        top: calc(100% + 4px);
        text-align: center;
        font-size: var(--text-sm);
        color: var(--ink-3);
        pointer-events: none;
    }
</style>
