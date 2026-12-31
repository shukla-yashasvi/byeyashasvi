/*
  Public contact details. No phone number. Add a link or the résumé only once
  the real address or file exists; anything left empty is not rendered.
*/

export const contact: {
  location: string
  email: string
  profiles: { label: string; url: string }[]
  /* Path of a file in public/, for example '/resume.pdf'. */
  resume: string | null
} = {
  location: 'Delhi-NCR, India',
  email: 'yashasvi.shukla.me@gmail.com',
  profiles: [
    { label: 'LinkedIn', url: 'https://www.linkedin.com/in/yashasvi-shukla-me/' },
    { label: 'GitHub', url: 'https://github.com/shukla-yashasvi' },
  ],
  resume: '/Yashasvi_Shukla_Resume.pdf',
}
