import { QuickLinkBlock } from './style';

const ListingQuickLink = props => {
  const { quicklink } = props;

  const keys = Object.keys(quicklink);
  const categories = quicklink?.category;
  const cities = quicklink?.city;

  if (!keys.length) return <></>;
  return (
    <div>
      <QuickLinkBlock item={cities} />
      <QuickLinkBlock item={categories} />
    </div>
  );
};

export default ListingQuickLink;
