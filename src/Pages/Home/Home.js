import {
  HeroBanner,
  PopularCategories,
  PreviousWinners,
  PricingPlans,
} from '../../Section';

const Home = () => {
  return (
    <main>
      <HeroBanner />
      <PopularCategories />
      <PreviousWinners />
      <PricingPlans />
    </main>
  );
};

export default Home;