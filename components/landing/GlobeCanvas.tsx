"use client";

import { useEffect, useRef } from "react";

const WORLD_BITMAP_B64 =
  "AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP4fAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAOz//wMA/v//AwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA4P//P/z/////+Q8AAADYAQCABwAAAADwBwAAAAAAAAAAAAAAAAAAAAAAAAAAf+D/4////////wAAAPjnAQAAAAAAAADgDwAAAAAAAAAAAAAAAAAAAAAAAAAA/v8/wP//////HwAAAPAHAAAAAAAAAAAA8AEAAAAAAAAAAAAAAAAAAAAAgIPveP+f////////DwAAAMBDAAAAAAAAAAAAgAEAAAAAAAAAAAAAAAAAAAAADgEAAv8D+P//////HwAAAAAAAAAAAAAeAAAA4P8AAAAAAAAAAAAAAAAAAADAAww4n/8B/P//////BwAAAAAAAAAAAH4AAAD8//8DAAD+AQAAAAAAAAAAAAAA+Ds4+30AAOD/////DwAAAAAAAAAAAAcAAMD//z8AAAAAAAAAAAAAAAAAAAAAwAAAwCcAAID/////DwAAAAAAAAAAwAEAAP7///99eABwAAAAAAAAAAAAAADwD2B4n7MDAAD/////BwAAAAAAAAAA8ADgAf7//////wH4AwAAAAAAAAAAAAD4/Xd8w38EAAD+////AwAAAAAAAAAA8ADw9v///////5H9fwAAABAAAAAAAADw/n9wx/+/AAD+////AwAAAAAAfwAAAAD4/f////////////8AAAAAgP8BAAAAgP8Bj///BwD+//8/AQAAAAD8/wEAAPD4/f///////////////AMA4P//H/7/+P/xHjz4HwDs////AAAAAAD//z8AMP7n+////////////////z8A/v//////P3BA/HzgDwDw//8PAAAAAMD///8x////+f////////////////8A8P///////////36Y/wD8/38AAAAAAOD///Hx/////v////////////////8dyP///////////x/A/wP4/x8AAAEAAPA//gf//////////////////////+8P/////////////wXAjwH4/wAA/gMAAPgf/+f//////////////////////wMEiP///////////zzcPwDwfwAA/AEAAP7P/////////////////////////wcwgP//////////H0wAfwDgfwAAAAAAwP/j/////////////////////////wUA+P//////////DzAEGADAHwAAAAAA4P/h/////////////////////5/zHwAA/P//////////AwD8AACAHwAAAAAA4P/D/////////////////////wf8BwAA+P/P////////AwD8AwAAHAAAAAAA4P8D9v//////////////////nwcHAAAAwD8D8P//////AQD8xwAAAAAAAAAAwPkB//////////////////8fAIADAAAAADgAwP//////BwD87wEAAAAAAAAYAPRB//////////////////8PAOAHAAAAAOwAAPz/////BwD4/wMAAAAAAAA8APfg//////////////////8DAPAHAAAAAAMAAPD//////wD4/wMAAAAAAAAcADvg//////////////////8AAPgDAAAAYAAAAPD//////wP8/w8AAAAAAAA8AAL3//////////////////8BAPABAAAACAAAAOD//////z///38AAAAAAIBzgP////////////////////9fAPAAAAAAAAAAAIj//////z/+//8AAAAAAIDj8/////////////////////9fADAAAAAAAAAAAAD//////z/+//8AAAAAAIDx8f////////////////////9fACAAAAAAAAAAAAD////////+/38BAAAAAADw/v/////////////////////fAAAAAAAAAAAAAAD9/////////88AAAAAAAAY///////////////////////PAAAAAAAAAAAAAAD2////////H8MCAAAAAADA//////////////////////9PAAAAAAAAAAAAAADg////////d+AHAAAAAAD4//////////////////////9HAAAAAAAAAAAAAADQ////////fwAFAAAAAADg////f8f/4//////////////DAAAAAAAAAAAAAADw////////fwkAAAAAAADA/9//P+b/4P////////////8BAAAAAAAAAAAAAADw/////////wcAAAAAAACA/4//H8B//P////////////9AAAAAAAAAAAAAAADw////////zwAAAAAAAACAfzz/DwD/+P///////////3/gAQAAAAAAAAAAAADw////////AwAAAAAAAADHBzj8DwD84P///////////wfwAAAAAAAAAAAAAADw////////AQAAAAAAAID/A/D4Dx/+wf///////////wMAAAAAAAAAAAAAAADw////////AQAAAAAAAID/AYP75P//4////////////QEwAAAAAAAAAAAAAADw//////8/AAAAAAAAAID/AANx/P//4f////////9/5AAwAAAAAAAAAAAAAADw//////8/AAAAAAAAAID/AADg/P//wf////////8/4AAQAAAAAAAAAAAAAADg//////8fAAAAAAAAAID/AGBg+P//w/////////9/wwEcAAAAAAAAAAAAAADg//////8PAAAAAAAAAIB//gdAYPP/////////////wQEfAAAAAAAAAAAAAADA//////8PAAAAAAAAAAAE/wcAAPD/////////////gOEfAAAAAAAAAAAAAACA//////8PAAAAAAAAAADE/wMAAPD/////////////QLgBAAAAAAAAAAAAAAAA//////8HAAAAAAAAAAD+/wcAAPj/////////////ATwAAAAAAAAAAAAAAAAA/P////8BAAAAAAAAAAD//39gAPj/////////////AQwAAAAAAAAAAAAAAAAA+P////8AAAAAAAAAAID////wR/j/////////////AwQAAAAAAAAAAAAAAAAA2P///38AAAAAAAAAAMD////3////////////////AQAAAAAAAAAAAAAAAAAAkP///38AAAAAAAAAAMD///////7//P//////////AwAAAAAAAAAAAAAAAAAAIP//YWAAAAAAAAAAAMD///////v/+P//////////AwAAAAAAAAAAAAAAAAAAQP//AGAAAAAAAAAAAOD///////H/4f//////////AQAAAAAAAAAAAAAAAAAA4P5/AOAAAAAAAAAAAPj///////P/A/7/////////AAAAAAAAAAAAAAAAAAAAgPh/AMACAAAAAAAAAPz//////+f/C/j///////9/AAAAAAAAAAAAAAAAAAAAAPl/AIAAAAAAAAAAAP7//////+f/xwH4//////9/AgAAAAAAAAAAAAAAAAAAAPE/AAAAAAAAAAAAAP7//////4///wfw//////8fAQAAAAAAAAAAAAAAAAAAAOA/AAAAAAAAAAAAAP///////4///w/A///3//8HAQAAAAAAAAAAAAAAAAAAAMA/ANABAAAAAAAAAP///////5///wfA/3/w/28AAAAAAAAAAAAAAAAAAAAAAIB/AAAGAAAAAAAAgP///////x///wcA/n/g/wcAAAAAAAAAAAAAAAAAAAAAAMB/wAEYAAAAAAAAAP///////x/+/wMA/h/A/2MAAAAAAAAAAAAAABAAAAAAAID/4AGAAwAAAAAAAP///////z/+/wEA/g/A/yMAAAAAAAAAAAAAAAAAAAAAAAD/+QDALwAAAAAAAP///////3/8fwAA/gfA/wcAAwAAAAAAAAAAAAAAAAAAAAD4/wAAAAAAAAAAAP///////3/4HwAA/gPA/w8AAwAAAAAAAAAAAAAAAAAAAADg/wAAAAAAAAAAgP/////////4DwAA/AAA/B8AAwAAAAAAAAAAAAAAAAAAAAAA+A8AAAAAAAAAgP/////////5AQAA/AAA/B8AAwAAAAAAAAAAAAAAAAAAAAAA8B8AAAAAAAAAgP////////97AAAA+AAA/B8ADAAAAAAAAAAAAAAAAAAAAAAAwA8AAAAAAAAAgP////////8HAAAA+AAAzB8AEAAAAAAAAAAAAAAAAAAAAAAAAB4AAAAAAAAAgP////////8HBgAA8AAAiB8AJAAAAAAAAAAAAAAAAAAAAAAAAAyAAAAAAAAAAP/////////vBwAA8AAABAeAAAAAAAAAAAAAAAAAAAAAAAAAABzwPgUAAAAAAP7/////////BwAAcAEABAJAIAAAAAAAAAAAAAAAAAAAAAAAADDx/gcAAAAAAPz/////////AwAAIAEADAAAKAAAAAAAAAAAAAAAAAAAAAAAAPD8/w8AAAAAAPj/////////AwAAAAMACAAAdAAAAAAAAAAAAAAAAAAAAAAAAID8/x8AAAAAAPj/////////AQAAAAMAMAAwEAAAAAAAAAAAAAAAAAAAAAAAAAD4/z8AAAAAAOD/4P//////AQAAAAAAcABwAAAAAAAAAAAAAAAAAAAAAAAAAAD8//8HAAAAAMD/wP//////AAAAAAAAYwB8AAAAAAAAAAAAAAAAAAAAAAAAAAD4//8PAAAAAAABAPz///9/AAAAAAAAZgAeAAAAAAAAAAAAAAAAAAAAAAAAAAD4//8fAAAAAAAAAPz///8/AAAAAAAAzIA/AAAAAAAAAAAAAAAAAAAAAAAAAAD+//8fAAAAAAAAAP7///8fAAAAAAAAuOA/AAEAAAAAAAAAAAAAAAAAAAAAAAD+//8/AAAAAAAAAP7///8HAAAAAAAAeOA/DwEAAAAAAAAAAAAAAAAAAAAAAAD///8/AAAAAAAAAP7///8DAAAAAAAA8OA/ABAAAAAAAAAAAAAAAAAAAAAAAAD///9/AAAAAAAAAP7///8DAAAAAAAA4MCfAzgAAAAAAAAAAAAAAAAAAAAAAID/////BwAAAAAAAPz///8BAAAAAAAA4MOfAyAPAAAAAAAAAAAAAAAAAAAAAID/////FwAAAAAAAPj///8AAAAAAAAAwAOMQuR/AAAAAAAAAAAAAAAAAAAAAAD//////wEAAAAAAPj//38AAAAAAAAAgAMABAD/AQAAAAAAAAAAAAAAAAAAAID//////wMAAAAAAPD//38AAAAAAAAAAAMABED80wAAAAAAAAAAAAAAAAAAAID//////x8AAAAAAPD//38AAAAAAAAAABwAAED8DwgAAAAAAAAAAAAAAAAAAID//////x8AAAAAAOD//38AAAAAAAAAAPgBAAD8B0AAAAAAAAAAAAAAAAAAAAD//////x8AAAAAAOD//38AAAAAAAAAAABkRQBwDAAAAAAAAAAAAAAAAAAAAAD+/////x8AAAAAAOD///8AAAAAAAAAAACAEAAAGAADAAAAAAAAAAAAAAAAAAD+/////w8AAAAAAOD///8AAAAAAAAAAAAAAAAAQAAAAAAAAAAAAAAAAAAAAAD8/////w8AAAAAAMD///8AAAAAAAAAAAAAABBAAAAAAAAAAAAAAAAAAAAAAAD4/////wcAAAAAAOD///8BAgAAAAAAAAAAAPhBAAAAAAAAAAAAAAAAAAAAAAD4/////wMAAAAAAOD///8BAgAAAAAAAAAAAPzAAAAAAAAAAAAAAAAAAAAAAADw/////wEAAAAAAPD///8BAwAAAAAAAAAAwP7AAQAAAAAAAAAAAAAAAAAAAADw/////wEAAAAAAPD///+AAwAAAAAAAAAA8P/AAQAAAAAAAAAAAAAAAAAAAADg/////wEAAAAAAPD////wAwAAAAAAAAAA8P/jAwCAAAgAAAAAAAAAAAAAAACA/////wEAAAAAAPD//z/wAQAAAAAAAAAA/P/vAwAAAAQAAAAAAAAAAAAAAAAA/v///wEAAAAAAPD//w/wAQAAAAAAAAAA/P//AwAAAAAAAAAAAAAAAAAAAAAA/P///wAAAAAAAOD//wfwAQAAAAAAAAAA/v//BwAAAAAAAAAAAAAAAAAAAAAA/P///wAAAAAAAOD//wfwAQAAAAAAAADA////HwAQAAAAAAAAAAAAAAAAAAAA/P///wAAAAAAAMD//wf4AAAAAAAAAAD4////HwAgAAAAAAAAAAAAAAAAAAAA/P//fwAAAAAAAMD//w/4AAAAAAAAAAD8////PwAAAAAAAAAAAAAAAAAAAAAA/P//PwAAAAAAAMD//wfwAAAAAAAAAAD8////fwAAAAAAAAAAAAAAAAAAAAAA/P//BwAAAAAAAID//wdwAAAAAAAAAAD+/////wAAAAAAAAAAAAAAAAAAAAAA/v//AQAAAAAAAID//wEgAAAAAAAAAAD8/////wEAAAAAAAAAAAAAAAAAAAAA/v//AAAAAAAAAID//wEAAAAAAAAAAAD+/////wEAAAAAAAAAAAAAAAAAAAAA/v9/AAAAAAAAAID//wEAAAAAAAAAAAD8/////wEAAAAAAAAAAAAAAAAAAAAA/v9/AAAAAAAAAAD//wAAAAAAAAAAAAD4/////wMAAAAAAAAAAAAAAAAAAAAA/v9/AAAAAAAAAAD+fwAAAAAAAAAAAAD4/////wEAAAAAAAAAAAAAAAAAAAAA/v8/AAAAAAAAAAD+fwAAAAAAAAAAAAD4/////wEAAAAAAAAAAAAAAAAAAAAA//8/AAAAAAAAAAD8PwAAAAAAAAAAAADw/////wEAAAAAAAAAAAAAAAAAAAAA//8fAAAAAAAAAAD8HwAAAAAAAAAAAADwP8D//wAAAAAAAAAAAAAAAAAAAAAA/v8PAAAAAAAAAAD8BwAAAAAAAAAAAAD4D4D9fwAAAAAAAAAAAAAAAAAAAAAA//8HAAAAAAAAAAAYAAAAAAAAAAAAAABwAID+fwAAAAAAAAAAAAAAAAAAAAAA/78DAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD8PwAAIAAAAAAAAAAAAAAAAACA/38AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADwPwAAQAAAAAAAAAAAAAAAAACA/38AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADwPwAAgAAAAAAAAAAAAAAAAADA/38AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACABgAAgAMAAAAAAAAAAAAAAACA/x8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAwAEAAAAAAAAAAAAAAACA/wMAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAgAEAAAAAAAAAAAAAAADA/wMAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADgAAsAAAAAAAAAAAAAAAAADAfwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADgAAOAAAAAAAAAAAAAAAAADA/wEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAAAHAAAAAAAAAAAAAAAAACAfwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABwAAAAAAAAAAAAAAAADAfwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACABwAAAAAAAAAAAAAAAADgHwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAwAAAAAAAAAAAAAAAADgHwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADgPwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADwHwAAAAAAAAAAAAAAAAAAAAAgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADwDwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADgBwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADgBzAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADAAwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADADwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAPwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAGAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAIAAAAAAAAAAAAAAAAAAAAAAAAAAAAEAAAAAAAAAAAAAAAAA+AEAAAAA4IEHAPwAAAAAAAAAAAAAAAAAAAAAAAAA4AAAAAAAAAAAAAAAAAAA/w8AAPz/////////AwAAAAAAAAAAAAAAAAAAAAAAcAAAAAAAAAAAAAAAAAD4//8fgP//////////PwAAAAAAAAAAAAAAAAAAAAAAcAAAAAAAAAAAAAAAAD////8/4P///////////z8AAAAAAAAAAAAAAAAAAAAA8wEAAAAAAAAAwPM///////8P/v////////////8BAAAAAAAAAAAAAAAAAAAA9wMAAAAAAAAA//////////8P////////////////BwAAAAAAAAAAAAAAAADg7wcAAAAAAGD+////////////////////////////BwAAAAAAAAAAAAAAAAAA4AcAAAAAAPj/////////////////////////////AQAAAAAAAABmAAA+/oeD/wcAAAAAAP////////////////////////////8/AAAAAAAAAP8bfwH4/////wEAAAAAAP////////////////////////////8PAAAAAADA////////////fwAAAAAA4P////////////////////////////8PAAAAAADA////////////AwAAAADw//////////////////////////////8PAAAAAPz///////////8fAAAAAAD///////////////////////////////9/AAAAcPj///////////8DAACAD/D///////////////////////////////8BAAAAwAH4//////////8HAADgHwD8//////////////////////////////8AAAAAAADg//////////9/wA/8AwD8//////////////////////////////8BAAAAAOD/////////////fwAAgP////////////////////////////////8PAAAAAID//////////////x/+////////////////////////////////////AQAAAMD///////////////////////////////////////////////////////P9AQDg///////////////////////////////////////////////////////////3////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////";

const DEG_TO_RAD = Math.PI / 180;
const RAMP = "·:-=+*#%@";

export function GlobeCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const bitmap = atob(WORLD_BITMAP_B64);
    let width = 0;
    let height = 0;
    let lon = -10;
    let dragX: number | null = null;
    let pointerX = -999;
    let pointerY = -999;
    let lastTime = 0;
    let rafId = 0;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    function draw() {
      if (!ctx || width === 0 || height === 0) return;
      ctx.clearRect(0, 0, width, height);

      const small = width < 700;
      const step = small ? 7 : 11;
      const radius = small ? width * 0.44 : Math.min(width * 0.27, height * 0.46);
      const cx = small ? width / 2 : width * 0.7;
      const cy = small ? radius + 50 : height * 0.48;
      const tilt = 15 * DEG_TO_RAD;

      ctx.font = `${step + 1}px monospace`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";

      for (let y = cy - radius; y <= cy + radius; y += step) {
        for (let x = cx - radius; x <= cx + radius; x += step) {
          const u = (x - cx) / radius;
          const v = (cy - y) / radius;
          const q = u * u + v * v;
          if (q > 1) continue;

          const z = Math.sqrt(1 - q);
          const yRot = v * Math.cos(tilt) + z * Math.sin(tilt);
          const zRot = z * Math.cos(tilt) - v * Math.sin(tilt);

          const lat = Math.asin(yRot) / DEG_TO_RAD;
          const lng = (((Math.atan2(u, zRot) / DEG_TO_RAD + lon + 540) % 360) + 360) % 360;
          const idx = Math.min(179, (90 - lat) | 0) * 360 + Math.min(359, lng | 0);
          const isLand = (bitmap.charCodeAt(idx >> 3) >> (idx & 7)) & 1;
          const isNear = Math.hypot(x - pointerX, y - pointerY) < 70;
          const light = Math.max(0, z * 0.8 - u * 0.2 + v * 0.2);

          ctx.fillStyle = `rgba(255,255,255,${
            isNear ? 1 : isLand ? 0.3 + 0.6 * light : 0.13
          })`;
          ctx.fillText(
            isLand || isNear ? RAMP[Math.min(8, (light * 8) | 0)] : "·",
            x,
            y
          );
        }
      }

      // Lagos marker (6.45° N, 3.4° E)
      const lagosLat = 6.45 * DEG_TO_RAD;
      const lagosLon = (3.4 - lon) * DEG_TO_RAD;
      const mx = Math.cos(lagosLat) * Math.sin(lagosLon);
      const my = Math.sin(lagosLat);
      const mz = Math.cos(lagosLat) * Math.cos(lagosLon);
      const sy = my * Math.cos(tilt) - mz * Math.sin(tilt);
      const sz = my * Math.sin(tilt) + mz * Math.cos(tilt);

      if (sz > 0) {
        const lx = cx + mx * radius;
        const ly = cy - sy * radius;
        ctx.fillStyle = "#fff";
        ctx.beginPath();
        ctx.arc(lx, ly, 5, 0, Math.PI * 2);
        ctx.fill();
        ctx.textAlign = "left";
        ctx.font = "14px Inter, sans-serif";
        ctx.fillText("Lagos", lx + 10, ly);
      }
    }

    function resize() {
      if (!canvas || !ctx) return;
      const dpr = window.devicePixelRatio || 1;
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      draw();
    }

    function loop(now: number) {
      if (now - lastTime > 40) {
        if (dragX === null && !prefersReducedMotion) {
          lon += 0.45;
        }
        draw();
        lastTime = now;
      }
      rafId = requestAnimationFrame(loop);
    }

    const onPointerDown = (e: PointerEvent) => {
      dragX = e.clientX;
      canvas.setPointerCapture(e.pointerId);
    };
    const onPointerUp = () => {
      dragX = null;
    };
    const onPointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointerX = e.clientX - rect.left;
      pointerY = e.clientY - rect.top;
      if (dragX !== null) {
        lon -= (e.clientX - dragX) * 0.4;
        dragX = e.clientX;
      }
    };
    const onPointerLeave = () => {
      pointerX = -999;
      pointerY = -999;
    };

    canvas.addEventListener("pointerdown", onPointerDown);
    canvas.addEventListener("pointerup", onPointerUp);
    canvas.addEventListener("pointercancel", onPointerUp);
    canvas.addEventListener("pointermove", onPointerMove);
    canvas.addEventListener("pointerleave", onPointerLeave);
    window.addEventListener("resize", resize);

    resize();
    rafId = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(rafId);
      canvas.removeEventListener("pointerdown", onPointerDown);
      canvas.removeEventListener("pointerup", onPointerUp);
      canvas.removeEventListener("pointercancel", onPointerUp);
      canvas.removeEventListener("pointermove", onPointerMove);
      canvas.removeEventListener("pointerleave", onPointerLeave);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-label="Rotating globe made of text characters"
      className="absolute inset-0 h-full w-full cursor-grab touch-pan-y active:cursor-grabbing"
    />
  );
}
