# Transparent vehicle artwork

The original twelve PNGs were edited with the built-in imagegen tool using the background-extraction workflow. Original WebP assets remain in the parent directory. The application uses these transparent siblings on both light and dark backgrounds.

Prompt used for the crane:

> Remove only the white background to true transparent alpha, including the white spaces between the yellow boom lattice. Preserve the precise existing blue truck, yellow crane, hook, hanging wooden crate, colors, shape, size, positions, composition and all details. Do not redraw, redesign, crop, add anything or change any vehicle part. Preserve the original 3:2 canvas and the location of every part because this is an educational app with fixed positioned labels. Retain a subtle natural ground shadow with transparency. Output a clean transparent PNG cutout for use on both light and dark UI backgrounds.

Prompt template for each other vehicle (substitute its asset key):

> Use case: background-extraction. Edit target: the supplied {key} vehicle illustration. Remove ONLY the white studio backdrop to genuine transparent alpha. Keep all actual vehicle surfaces opaque, including white paint, white stripes, white sails, headlights, silver metal and glossy highlights. Also remove the background in holes, wheel-spoke gaps, and between separate parts. Strictly preserve the exact original subject, colors, position, angle, geometry and all details: this image has percentage-positioned educational labels. Keep the original 3:2 landscape canvas and composition; no cropping, rescaling the subject within the canvas, or extra margins. Do not redraw, redesign, add glow, add an outline, add colored haze, add a vignette, add a ground plane, add text or add anything else. Only a very subtle semi-transparent original contact shadow may remain directly underneath. Output a clean transparent PNG cutout with crisp antialiased edges, suitable for both dark navy and light backgrounds.

Every output was checked for an alpha channel and a 3:2 canvas. The original generation source paths are recorded in manifest.json. The five garage illustrations were created with built-in imagegen using the vehicle descriptions and prompt recorded in the same manifest.
