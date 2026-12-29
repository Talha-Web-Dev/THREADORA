const StatCard = ({ title, value, description, icon: Icon }) => {
  return (
    <div className="border border-black/10 bg-white p-6">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-xs tracking-widest text-threadora-stone">
            {title}
          </p>
          <h2 className="mt-4 font-display text-3xl">{value}</h2>
          <p className="mt-2 text-xs text-threadora-stone">{description}</p>
        </div>

        <div className="bg-threadora-light p-3">
          {Icon && <Icon size={21} />}
        </div>
      </div>
    </div>
  );
};

export default StatCard;
