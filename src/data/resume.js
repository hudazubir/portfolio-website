// Resume download settings, shared by the Navbar and Contact buttons.
// The PDF itself lives at public/resume.pdf and is updated by `npm run resume`.

export const resume = {
  ready: true, // set to false to hide every Resume button
  url: `${import.meta.env.BASE_URL}resume.pdf`,
  fileName: 'Nurhuda-Zubir-Resume.pdf', // name of the file people get when they download
}
