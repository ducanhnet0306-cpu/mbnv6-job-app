
// import { useAppContext } from '@/context/app-context';

export default function UserInfo() {
  //const  {state, dispatch }  = useAppContext();
  console.log("UserInfo Render")
  return (
    
      <div>
        {/* <div>Hello {state?.user?.name}</div>
        <button onClick={() => dispatch({ type: "USER_SUCCESS", response: {id: 1, name: 'Vu Van Quy ' + (new Date().getTime())} })}>Hello</button> */}
      </div>
  );
}