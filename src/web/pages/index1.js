import styles from '@/app/page.module.css'
import fetcher from '@/libs/fetcher';
import Link from 'next/link';

const API = 'http://localhost:3000/api/categories' ;

export default function Home({ fallbackData, isServer }) {
  const data = fallbackData;

  return (
    <main className={styles.main}>
      <div className={styles.description}>
        <p>
          Test Get started by editing&nbsp;
          <code className={styles.code}>app/page.js</code>
        </p>
        <div>
        <Link href="/" >Home</Link>
        <Link href="/test" >Test</Link>
          <Link href="/test?v=1" >
            Test 1
          </Link>
        </div>
        <div>
      {
            data?data.map((item, index) => {
              return (
                <div
                  key={index}
                  item={item.name}
                >{item.name}</div>
              )
            }):null
          }
      </div>
      </div>
    </main>
  )
}


Home.getInitialProps = async (ctx) => {
  let q='';
  if (ctx.query){
    if (ctx.query.v) q='?v='+ctx.query.v;
  }
  const data = await fetcher({url:'http://localhost:3000/api/categories' + q});
  return { fallbackData: data, isServer: true }
}
