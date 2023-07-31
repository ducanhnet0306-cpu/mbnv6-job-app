import dynamic from "next/dynamic";

const HeadNavDynamic = dynamic(() => import("./head-nav.js"), { ssr: false });

const HeadNavBlock = () => <HeadNavDynamic />;

export default HeadNavBlock;
