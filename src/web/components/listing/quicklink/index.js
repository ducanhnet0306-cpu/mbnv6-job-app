import { QuickLinkBlock } from './style';

const ListingQuickLink = props => {
  const { quicklink } = props;

  const categories = quicklink?.category;
  const cities = quicklink?.city;

  return (
    <div className="flex flex-col gap-2">
      {cities && <QuickLinkBlock item={cities} />}
      {categories && <QuickLinkBlock item={categories} />}
    </div>
  );
};

export default ListingQuickLink;
