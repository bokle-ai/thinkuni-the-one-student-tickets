const SponsorBanner = ({ imageUrl = "SponserBanner/1.jpg"}) => {
  return (
    <div className="max-w-6xl sectionSpacing mx-auto p-4 mt-4 sm:mt-8 md:mt-12">
      <div className="relative rounded-lg overflow-hidden shadow-lg">
        <img
          loading="lazy"
          src={imageUrl}
          alt="Sponsor"
          className="w-full h-auto max-h-[350px] sm:max-h-[300px] md:max-h-[350px] object-cover transition duration-300 hover:opacity-90"
        />
      </div>
    </div>
  );
};

export default SponsorBanner;

