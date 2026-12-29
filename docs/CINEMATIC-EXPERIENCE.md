# Exploring Aero Connect

The homepage opens on the real-time model. Watch film opens a separate native dialog, pauses the canvas and plays a silent six-second illustrative MP4. Escape closes the player. Explore in 3D opens the nine-stop scroll sequence. The side controls jump between the overview, gateway, avenue, villa, palms, masterplan, sunset, night and closing aerial. GSAP tracks progress, Lenis smooths scrolling and camera.ts defines eye and focus paths. Reduced motion skips the scroll sequence.

Explore plots gives orbit controls and a keyboard-accessible list of model identifiers. Reset camera returns to the overhead view. Escape leaves plot mode. Availability, facing and prices are intentionally absent.

The film contains three Cycles shots at 1024 by 576. To reproduce the preview from the repository root on a compatible NVIDIA machine run

    blender -b -Y model-source/Showroom.blend -s 1 -e 144 -j 3 -a -- --cycles-device OPTIX

Then run node scripts/film.mjs from frontend with FFmpeg on PATH. The script expects 48 PNGs in model-source/final. It interpolates 8 source frames per second to 24 and generates a WebP poster. The low sample count and interpolation can introduce shimmer and motion artifacts. The remaining tour chapters are real-time only.
