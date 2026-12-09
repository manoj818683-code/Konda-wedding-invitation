KONDA TELUGU WEDDING INVITATION — VERCEL DEPLOYMENT

PROJECT FILES
- index.html              Main invitation page and sections
- style.css               Design, decorative borders, mobile layout and door animation
- script.js               Temple door opening, music, and Google Maps button links
- invitation-data.js      Google Maps links / venue search text
- assets/                 Temple artwork, reference illustrations, personal photos and music

REFERENCE ILLUSTRATIONS ADDED FROM YOUR FOUR UPLOADED INVITATION IMAGES
- assets/ganesha-illustration.jpg  Lord Ganesha image for the invocation section
- assets/wedding-ceremony.jpg      Traditional bride-and-groom ceremony illustration
- assets/wedding-venue.jpg         Traditional decorated wedding venue illustration
- assets/dinner-food.jpg           Banana-leaf meal illustration
- assets/temple-doors.jpg          Grand gold temple doors for the opening screen

The venue and food artwork are decorative illustrations cropped from your supplied invitation references. They are not photographs of the actual physical venue or the actual food service.

ADD YOUR PERSONAL MEDIA
Place these files in assets/:
- groom.jpg             Groom portrait
- bride.jpg             Bride portrait
- wedding-music.mp3     Your traditional instrumental wedding music

Use portrait photos for groom.jpg and bride.jpg. Keep the names above exactly so the website can find them. The personal photos and music were not included in the reference screenshots, so you need to add your own files.

WHERE TO ADD GOOGLE MAPS LINKS
The wedding map button is directly below the wedding venue address. The dinner map button is directly below the dinner venue address. These are the easiest places for guests to find directions.

To use exact Google Maps Share links:
1. Open the location in Google Maps.
2. Choose Share and Copy link.
3. Open invitation-data.js.
4. Paste the copied link between the quotes for weddingMapUrl or dinnerMapUrl.

Example format (replace with your own copied link):
  weddingMapUrl: "PASTE WEDDING GOOGLE MAPS SHARE LINK HERE",
  dinnerMapUrl: "PASTE DINNER GOOGLE MAPS SHARE LINK HERE",

Leave either URL as an empty string ("") to use the address-based Google Maps search already configured underneath. Do not paste a link into index.html or script.js.

DEPLOY TO VERCEL (FREE)
1. Extract this ZIP on your computer.
2. Add groom.jpg, bride.jpg and wedding-music.mp3 into the assets folder.
3. Upload the contents of this project folder (not the ZIP itself) to a GitHub repository.
4. In Vercel, choose Add New → Project and import that GitHub repository.
5. Select Framework Preset: Other. Leave Build Command and Output Directory empty.
6. Click Deploy. Vercel will provide your .vercel.app address.
7. For later edits, upload/push the changed files to GitHub; Vercel redeploys automatically.

MOBILE AUDIO
Music starts from the visitor's tap on the temple-door button, which is the expected mobile-browser gesture for starting audio. If the MP3 is missing or playback is blocked, the invitation still opens and the floating music button can be used to retry.

CUSTOMIZATION
- Change invitation wording: index.html
- Change sizes, spacing, colors and layout: style.css
- Change map destinations: invitation-data.js
- Replace personal photos/music: assets/groom.jpg, assets/bride.jpg, assets/wedding-music.mp3

DATE NOTE
The supplied invitation note says “తెల్లవారితే ఆదివారం”. Please verify that wording before publishing: 19 December 2026 is a Saturday.
