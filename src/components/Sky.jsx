import React, { useEffect, useRef, useState } from 'react';

const RAD = Math.PI / 180;
// Same place and view as scripts/sky.py.
const LAT = 41.29 * RAD;
const AZ = 118 * RAD;
const ALT = 32 * RAD;
const FOV = 78 * RAD;
const DEGREES_PER_SECOND = 0.25; // the real sky turns 0.25 degrees per minute
const FRAME = 1000 / 30;

// [ra, dec, a, b, ...] in hundredths of a degree to unit vectors
const vectors = (flat) => {
    const list = [];
    for (let i = 0; i < flat.length; i += 4) {
        const ra = (flat[i] / 100) * RAD;
        const dec = (flat[i + 1] / 100) * RAD;
        list.push({ x: Math.cos(dec) * Math.cos(ra), y: Math.cos(dec) * Math.sin(ra), z: Math.sin(dec), a: flat[i + 2], b: flat[i + 3] });
    }
    return list;
};

const softDot = (color, tight) => {
    const dot = document.createElement('canvas');
    dot.width = dot.height = 128;
    const ctx = dot.getContext('2d');
    const gradient = ctx.createRadialGradient(64, 64, 0, 64, 64, 64);
    gradient.addColorStop(0, color);
    if (tight) gradient.addColorStop(0.3, `${color}40`);
    gradient.addColorStop(1, `${color}00`);
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, 128, 128);
    return dot;
};

const startSky = (canvas, data, isPaused, onReady) => {
    const ctx = canvas.getContext('2d');
    const clouds = vectors(data.clouds).map((c) => ({ ...c, size: (c.a / 10) * RAD, alpha: c.b / 1000 }));
    const stars = vectors(data.stars).map((s, i) => {
        const mag = s.a / 10;
        return { ...s, mag, color: data.colors[s.b], radius: Math.max(0.8, (mag < 2.2 ? 2.9 : 4) * 10 ** (-0.125 * mag)), alpha: Math.min(1, 10 ** (-0.05 * Math.max(0, mag - 2))), phase: i * 2.4, speed: 1.2 + (i % 7) * 0.35 };
    });
    const cloudDot = softDot('#8ea6dc');
    const halos = data.colors.map((color) => softDot(color, true));
    let width, height, scale, frame;
    let last = 0;
    let time = 0; // seconds of movement so far
    let meteor = null;
    let nextMeteor = 4;

    const resize = () => {
        const ratio = Math.min(window.devicePixelRatio || 1, 2);
        width = canvas.clientWidth;
        height = canvas.clientHeight;
        canvas.width = width * ratio;
        canvas.height = height * ratio;
        ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
        scale = Math.max(width, height * 1.6); // like background-size: cover on the 1600 x 1000 picture
        draw();
    };

    const draw = () => {
        const lst = (data.siderealTime + time * DEGREES_PER_SECOND) * RAD;
        const k = scale / 4 / Math.tan(FOV / 4);
        const [sinL, cosL, sinLat, cosLat] = [Math.sin(lst), Math.cos(lst), Math.sin(LAT), Math.cos(LAT)];
        const [sinAz, cosAz, sinAlt, cosAlt] = [Math.sin(AZ), Math.cos(AZ), Math.sin(ALT), Math.cos(ALT)];
        const place = (p, margin) => {
            const cosHour = p.x * cosL + p.y * sinL;
            const north = p.z * cosLat - cosHour * sinLat;
            const east = p.y * cosL - p.x * sinL;
            const up = p.z * sinLat + cosHour * cosLat;
            const ahead = north * cosAz + east * sinAz;
            const depth = up * sinAlt + ahead * cosAlt;
            if (depth < 0) return null;
            const q = (2 * k) / (1 + depth);
            const x = width / 2 + q * (east * cosAz - north * sinAz);
            const y = height / 2 - q * (up * cosAlt - ahead * sinAlt);
            return x > -margin && x < width + margin && y > -margin && y < height + margin ? [x, y] : null;
        };

        ctx.clearRect(0, 0, width, height);
        for (const cloud of clouds) {
            const r = cloud.size * k;
            const at = place(cloud, r);
            if (!at) continue;
            ctx.globalAlpha = cloud.alpha;
            ctx.drawImage(cloudDot, at[0] - r, at[1] - r, 2 * r, 2 * r);
        }
        for (const star of stars) {
            const at = place(star, 20);
            if (!at) continue;
            const r = Math.max(0.6, (star.radius * scale) / 1600);
            const twinkle = star.mag < 4.5 ? 0.78 + 0.22 * Math.sin(time * star.speed + star.phase) : 1;
            ctx.fillStyle = star.color;
            if (star.mag < 2.2) {
                const halo = r * (6 + 2 * twinkle);
                ctx.globalAlpha = 0.5 * twinkle;
                ctx.drawImage(halos[star.b], at[0] - halo, at[1] - halo, halo * 2, halo * 2);
            }
            ctx.globalAlpha = star.mag < 2.2 ? 1 : star.alpha * twinkle;
            ctx.beginPath();
            ctx.arc(at[0], at[1], r, 0, 7);
            ctx.fill();
        }
        if (meteor) {
            const age = (time - meteor.start) / 0.9;
            const x = meteor.x - age * 320;
            const y = meteor.y + age * 150;
            const tail = ctx.createLinearGradient(x, y, x + 130, y - 61);
            tail.addColorStop(0, '#e8ecf4');
            tail.addColorStop(1, '#e8ecf400');
            ctx.globalAlpha = Math.sin(Math.PI * Math.min(1, age));
            ctx.strokeStyle = tail;
            ctx.lineWidth = 1.6;
            ctx.beginPath();
            ctx.moveTo(x, y);
            ctx.lineTo(x + 130, y - 61);
            ctx.stroke();
        }
        ctx.globalAlpha = 1;
    };

    const tick = (now) => {
        frame = requestAnimationFrame(tick);
        const passed = now - last;
        if (passed < FRAME - 2) return;
        last = now;
        if (isPaused()) return;
        time += Math.min(passed, 100) / 1000; // no jump after the tab was in the background
        if (meteor && time - meteor.start > 0.9) meteor = null;
        if (time > nextMeteor) {
            meteor = { start: time, x: width * (0.35 + 0.6 * Math.random()), y: height * (0.08 + 0.5 * Math.random()) };
            nextMeteor = time + 9 + 9 * Math.random();
        }
        draw();
    };

    resize();
    onReady();
    window.addEventListener('resize', resize);
    frame = requestAnimationFrame(tick);
    return () => {
        window.removeEventListener('resize', resize);
        cancelAnimationFrame(frame);
    };
};

const Sky = ({ paused }) => {
    const canvas = useRef(null);
    const pausedRef = useRef(paused);
    const [ready, setReady] = useState(false);

    useEffect(() => {
        pausedRef.current = paused;
    }, [paused]);

    useEffect(() => {
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
        let stop;
        let gone = false;
        import('../assets/stars.json')
            .then(({ default: data }) => {
                if (!gone) stop = startSky(canvas.current, data, () => pausedRef.current, () => setReady(true));
            })
            .catch(() => {}); // the still picture stays
        return () => {
            gone = true;
            stop?.();
        };
    }, []);

    return (
        <div className="sky" aria-hidden="true">
            {!ready && <div className="sky-still" />}
            <canvas ref={canvas} className="absolute inset-0 h-full w-full" />
        </div>
    );
};

export default Sky;
