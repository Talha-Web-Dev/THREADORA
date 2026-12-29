import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";

const CategoryCard = ({ title, image, description, category }) => {
  return (
    <Link
      to={`/shop?category=${category}`}
      className="group relative block overflow-hidden bg-threadora-sand"
    >
      <div className="aspect-[3/4] overflow-hidden">
        <img
          src={image}
          alt={`${title} fashion collection`}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
      </div>

      <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" />

      <div className="absolute bottom-0 left-0 flex w-full items-end justify-between p-5 text-white sm:p-7">
        <div>
          <p className="mb-2 text-[10px] tracking-[0.2em] text-white/75">
            EXPLORE COLLECTION
          </p>

          <h3 className="font-display text-3xl sm:text-4xl">{title}</h3>

          <p className="mt-2 text-xs text-white/75">{description}</p>
        </div>

        <span className="flex h-10 w-10 items-center justify-center rounded-full border border-white/70 transition-colors group-hover:bg-white group-hover:text-threadora-dark">
          <ArrowUpRight size={19} />
        </span>
      </div>
    </Link>
  );
};

export default CategoryCard;
