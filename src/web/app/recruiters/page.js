import styles from '@/app/page.module.css'
import fetcher from '@/libs/fetcher';
import Link from 'next/link';
import UserInfo from '@/app/components/user-info';

// export const dynamic = 'auto'
// export const dynamicParams = true
// export const revalidate = 'force-cache'
// export const fetchCache = 'force-cache'
// //export const runtime = 'edge'
// export const preferredRegion = 'auto'


const API = 'http://localhost:3000/api/categories';

export default async function Home(props) {
  console.log('======props:', props)
  const { data } = await getData(props.searchParams);



  return (
    <main className={styles.main}>
      <div className={styles.description}>
        <p>
          Hello
        </p>
        <div>
          <Link href="/" prefetch={false}>Home</Link>
          <Link href="/test" prefetch={false}>Test</Link>
          <Link href="/test/test2" prefetch={false}>Test 2</Link>
          <Link href="/test3" prefetch={false}>Test 3</Link>
        </div>
        <div>
          {
            data ? data.map((item, index) => {
              return (
                <div
                  key={index}
                  item={item.name}
                >{item.name}</div>
              )
            }) : null
          }
        </div>
        <UserInfo />
      </div>
    </main>
  )
}

async function getData(p) {
  let q = p ? `?v=${p.v}` : '';
  q = '';
  //const data = await fetcher({url:'http://localhost:3000/api/categories'+q});

  const res = await fetch('http://localhost:3000/api/categories' + q, { next: { revalidate: 60 } })
  const data = await res.json();
  return { data, isServer: true }
}