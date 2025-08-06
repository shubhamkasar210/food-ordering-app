import RestaurantCard, { withPromotedLabel } from "./RestaurantCards";
import { useState, useEffect, useContext } from "react";
import Shimmer from "./Shimmer";
import { Link } from "react-router-dom";
import useOnlineStatus from "../utils/useOnlineStatus";
import UserContext from "../utils/UserContext";

const Body = () => {
  // Local state variable - super powerful variable
  const [listOfRestaurants, setListOfRestaurants] = useState([]);
  const [filteredRestaurant, setFilteredRestaurant] = useState([]);
  const [searchText, setSearchText] = useState("");

  const RestaurantCardPromoted = withPromotedLabel(RestaurantCard);

  // Whenever state variables update, react triggers a reconciliation cycle(re-renders the component)

  // there are 2 arguments - 1.callback function 2.dependency
  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    const data = await fetch(
      "https://www.swiggy.com/dapi/restaurants/search/v3?lat=18.5246091&lng=73.8786239&str=Biryani&trackingId=a801f955-8b59-7b7c-c2d6-e3da7e6af9bc&submitAction=ENTER&queryUniqueId=a4a9b28b-1baa-0684-6c65-d5b7cf6ec835"
    );
    const json = await data.json();

    // Optional Chaining
    setListOfRestaurants(
      json?.data?.cards[1]?.groupedCard?.cardGroupMap?.DISH?.cards
    );
    setFilteredRestaurant(
      json?.data?.cards[1]?.groupedCard?.cardGroupMap?.DISH?.cards
    );
  };

  const onlineStatus = useOnlineStatus();
  if (onlineStatus === false)
    return (
      <h1>looks like you offline, please check your internet connection</h1>
    );

  const { loggedInUser, setUserName } = useContext(UserContext);

  return listOfRestaurants.length === 0 ? (
    <Shimmer />
  ) : (
    <div className="body">
      <div className="filter flex">
        <div className="search m-4 p-4">
          <input
            type="text"
            className="border border-solid border-black"
            value={searchText}
            onChange={(e) => {
              setSearchText(e.target.value);
            }}
          />
          <button
            className="px-4 py-2 bg-green-100 m-4 rounded-lg"
            onClick={() => {
              // Filter the restraunt cards and update the UI
              // searchText

              const filteredRestaurant = listOfRestaurants.filter((res) =>
                res?.card?.card?.restaurant?.info?.name
                  ?.toLowerCase()
                  .includes(searchText.toLowerCase())
              );
              setFilteredRestaurant(filteredRestaurant);
            }}
          >
            Search
          </button>
        </div>
        <div className="search m-4 p-4 flex items-center">
          <button
            className="px-4 py-2 bg-gray-100 rounded-lg"
            onClick={() => {
              const filteredList = listOfRestaurants.filter(
                (res) => res?.card?.card?.restaurant?.info?.avgRating > 4.0
              );
              setListOfRestaurants(filteredList);
            }}
          >
            Top Rated Restaurants
          </button>
        </div>

        {/* <div className="search m-4 p-4 flex items-center">
          <label>UserName :</label>
          <input
            type="text"
            value={loggedInUser}
            onChange={(e) => setUserName(e.target.value)}
            className="border border-black p-2"
          />
        </div> */}
      </div>
      <div className="flex flex-wrap">
        {filteredRestaurant
          .filter((res) => res?.card?.card?.restaurant?.info?.id)
          .map((res) => (
            <Link
              key={res?.card?.card?.info?.id}
              to={"/restaurants/" + res?.card?.card?.restaurant?.info?.id}
            >
              {res?.card?.card?.restaurant?.info?.promoted ? (
                <RestaurantCardPromoted
                  resData={res?.card?.card?.restaurant?.info}
                />
              ) : (
                <RestaurantCard resData={res?.card?.card?.restaurant?.info} />
              )}
            </Link>
          ))}
      </div>
    </div>
  );
};

export default Body;
