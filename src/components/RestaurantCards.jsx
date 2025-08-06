import { useContext } from "react";
import { CDN_URL } from "../utils/constants";
import UserContext from "../utils/UserContext";

const RestaurantCard = (props) => {
  const {loggedInUser} = useContext(UserContext);
  if (!props.resData) return null;

  const { cloudinaryImageId, name, cuisines, avgRating, costForTwo } =
    props.resData;

  return (
    <div className="m-4 p-4 w-[237px] h-[450px] rounded-lg bg-gray-100 hover:bg-gray-200">
      <img
        className="rounded-lg h-48 w-52"
        alt="res-logo"
        src={CDN_URL + cloudinaryImageId}
      />
      <h4 className="font-bold py-4 text-lg">{name}</h4>
      <h4>{cuisines.join(", ")}</h4>
      <h4>{avgRating} stars</h4>
      <h4>₹{costForTwo / 100} FOR TWO</h4>
      {/* <h4>User : {loggedInUser}</h4> */}
    </div>
  );
};

export const withPromotedLabel = (RestaurantCard) => {
  return (props) => {
    return (
      <div>
        <label className="absolute bg-black text-white m-1 p-2 rounded-lg">Promoted</label>
        <RestaurantCard {...props} />
      </div>
    );
  };
};

export default RestaurantCard;
