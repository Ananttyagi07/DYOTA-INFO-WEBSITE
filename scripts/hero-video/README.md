# Hero background video

`public/video/hero.mp4` (with `hero-poster.jpg` as the first frame) is an original, procedurally generated clip (a slow dolly down a data-centre aisle in the brand blues), so it carries no stock-footage licence. It loops seamlessly: 16 s, the camera travels exactly eight rack-widths, and every blink rate, light pulse and sweep repeats a whole number of times per loop.

Re-render after editing `scene.html` (colours, speed, density):

```bash
cd scripts/hero-video
npm i --no-save three            # scene.html loads ./node_modules/three
node render.mjs ./frames 24      # 384 JPEG frames (needs system Chrome, see executablePath in render.mjs)
ffmpeg -framerate 24 -i frames/%04d.jpg -vf format=yuv420p -c:v libopenh264 -b:v 1500k -profile:v high -g 48 -movflags +faststart -an ../../public/video/hero.mp4
ffmpeg -i frames/0000.jpg -q:v 4 -vf scale=1600:-1 ../../public/video/hero-poster.jpg
```

To use a real stock clip instead, replace `hero.mp4` and `hero-poster.jpg` (keep the names). Check the licence allows commercial website use first.
