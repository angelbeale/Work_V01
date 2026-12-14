# Drop folder

Put new images and videos here, in a folder per project:

    inbox/
      bird-game/
        screenshot-1.png
        trailer.mp4
      poster-series/
        poster-a.jpg

Then run `npm run images` (or ask Claude). Each file is resized, compressed
and copied to `public/projects/<project>/`; the originals move to `inbox/_done/`.

Nothing in this folder is published. Only the processed copies are.
