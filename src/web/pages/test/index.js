import { cache } from 'react'
import styles from '@/app/page.module.css'
import fetcher from '@/libs/fetcher';
import Link from 'next/link';
import { useAppContext } from '@/context/app-context';

const API = 'http://localhost:3000/api/categories' ;

export default function Home({ fallbackData, isServer }) {
  const data = fallbackData;

  //const  {state, setState }  = useAppContext();
  const  {state, dispatch }  = useAppContext();
  
  
  console.log(state)
  return (
    <main className={styles.main}>
      <div className={styles.description}>
        <p>
          Hello {state?.user?.name}
        </p>
        <div>
        <Link href="/" legacyBehavior={true}><a>Home</a></Link>
        <Link href="/test" legacyBehavior={true}><a>Test 1</a></Link>
        <Link href="/test/test2" legacyBehavior={true}><a>Test 2</a></Link>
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
      <button onClick={() => dispatch({ type: "USER_SUCCESS", response: {id: 1, name: 'Vu Van Quy'} })}>Hello</button>
      {/* <button onClick={() => setState({user: {id: 1, name: 'Vu Van Quy'} })}>Hello</button> */}

      </div>
    </main>
  )
}


Home.getInitialProps = async (ctx) => {
  let res = ctx.res;
  if (res)
  res.setHeader('Cache-Control', 'public, max-age=100')

  let q='';
  if (ctx.query){
    if (ctx.query.v) q='?v='+ctx.query.v;
  }
//  const data = await fetcher({url:'http://localhost:3000/api/categories' + q});
  const resp = await fetch('http://localhost:3000/api/categories'+q, { next: { revalidate: 60 } })
  const data = await resp.json();

  await getData(ctx.query);
  await getData(ctx.query);

  return { fallbackData: data, isServer: true }
}


async function getData(p){
  console.log('getdata')
  let q = p?`?v=${p.v}`:'';
  q='';

  const data = fetcher('http://localhost:3000/api/categories'+q);
  return { fallbackData: data, isServer: true }
}
