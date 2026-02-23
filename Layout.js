
import Head from 'next/head'

export default function Layout({ title, description, children }) {
  return (
    <>
      <Head>
        <title>{title}</title>
        <meta name="description" content={description} />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>
      <div style={{fontFamily:'Arial, sans-serif', padding:'20px', maxWidth:'1100px', margin:'auto'}}>
        <header style={{paddingBottom:'20px'}}>
          <h1>JRB BUILDERS</h1>
          <p><strong>Roofing & General Building Specialists in Brighton</strong></p>
          <p>Call 07368 442635 | Brandonredman002@gmail.com</p>
          <hr/>
        </header>
        {children}
        <hr/>
        <footer>
          <p>© {new Date().getFullYear()} JRB Builders | Roofers Brighton</p>
        </footer>
      </div>
    </>
  )
}
