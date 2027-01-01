# Source and export

The untouched Phase 11 file is under model-source/aero-phases. The uncompressed GLB and the backup web-original.glb are in model-source. The live base GLB is unchanged. Showroom.blend is the separate enhanced Blender 5.3.1 scene. The inspection script reports connected mesh bounds in Blender coordinates.

From frontend run node scripts/leaves.mjs and node scripts/surfaces.mjs. From the repository root run the following with Blender on PATH.

    blender -b -Y model-source/aero-phases/Aero-Connect-Phase-11.blend -P model-source/enhance.py

This rebuilds Showroom.blend and frontend/public/models/details.glb. The extra layer shares the base coordinate system. It groups bevelled roof caps, window framing, sun shades, balcony rails, plinths, approach paving, gateway fins and leaf cards by material. The web loader filters unrelated hidden objects from the export. The frame remap is normalized in the copy. Original vehicle and palm clips remain in the interactive base.

For a higher quality film, refine the existing vehicle bodies, replace the remaining coarse crowns with species-specific scans, review the glazing and contact shadows, then raise Cycles samples and render every frame. Check scale and design with the client before publishing. Do not overwrite the master.
