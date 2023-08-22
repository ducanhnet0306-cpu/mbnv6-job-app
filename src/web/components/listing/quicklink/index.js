import { QuickLinkBlock } from "./style";

const ListingQuickLink = (props) => {
  const { quicklink } = props;
  const keys = Object.keys(quicklink);
  if (!keys.length) return <></>;
  return (
    <div>
      {keys.map((key, index) => {
        const item = quicklink[key];
        return <QuickLinkBlock key={key} item={item} />;
      })}
    </div>
  );
};

export default ListingQuickLink;
