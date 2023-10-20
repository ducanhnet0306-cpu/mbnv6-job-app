import { QuickLinkBlock } from './style';

const ListingQuickLink = props => {
  const { quicklink } = props;

  const categories = quicklink?.category;
  const cities = quicklink?.city;

  return (
    <div>
      {cities && <QuickLinkBlock item={cities} />}
      {categories && <QuickLinkBlock item={categories} />}
    </div>
  );
};

export default ListingQuickLink;
