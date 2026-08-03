import React, { useState } from "react";
import "./ConferenceEvent.css";
import { useSelector, useDispatch } from "react-redux";
import { incrementQuantity, decrementQuantity } from "./SelectVenue/venueSlice";
import NavBar from "../../ui/NavBar";
import Logo from "../../ui/Logo";
import NavLinks from "../../ui/NavLinks";
import GoTo from "../../ui/GoTo";
import Button from "../../ui/Button";
import ProductContainer from "../../ui/ProductContainer";
import TotalProductCost from "../../ui/TotalProductCost";
import Venue from "./SelectVenue/Venue";
import Addon from "./SelectAddon/Addon";
import Meal from "./SelectMeal/Meal";
import ProductText from "../../ui/ProductText";
import VenueSelection from "./SelectVenue/VenueSelection";
import AddonSelection from "./SelectAddon/AddonSelection";
import MealSelection from "./SelectMeal/MealSelection";
import NumberOfPeople from "./SelectMeal/NumberOfPeople";
import TotalCost from "../ShowDetails/TotalCost";

const ConferenceEvent = () => {
  const [showItems, setShowItems] = useState(false);
  const [numberOfPeople, setNumberOfPeople] = useState(1);
  const venueItems = useSelector((state) => state.venue);
  const avItems = useSelector((state) => state.av);
  const mealsItems = useSelector((state) => state.meals);
  const dispatch = useDispatch();
  const remainingAuditoriumQuantity =
    3 -
    venueItems.find((item) => item.name === "Auditorium Hall (Capacity:200)")
      .quantity;

  const handleToggleItems = () => {
    console.log("handleToggleItems called");
    setShowItems(!showItems);
  };

  const handleAddToCart = (index) => {
    if (
      venueItems[index].name === "Auditorium Hall (Capacity:200)" &&
      venueItems[index].quantity >= 3
    ) {
      return;
    }
    dispatch(incrementQuantity(index));
  };

  const handleRemoveFromCart = (index) => {
    if (venueItems[index].quantity > 0) {
      dispatch(decrementQuantity(index));
    }
  };
  const handleIncrementAvQuantity = (index) => {};

  const handleDecrementAvQuantity = (index) => {};

  const handleMealSelection = (index) => {};

  const getItemsFromTotalCost = () => {
    const items = [];
    venueItems.forEach((item) => {
      if (item.quantity > 0) {
        items.push({ ...item, type: "venue" });
      }
    });
    avItems.forEach((item) => {
      if (
        item.quantity > 0 &&
        !items.some((i) => i.name === item.name && i.type === "av")
      ) {
        items.push({ ...item, type: "av" });
      }
    });
    mealsItems.forEach((item) => {
      if (item.selected) {
        const itemForDisplay = { ...item, type: "meals" };
        if (item.numberOfPeople) {
          itemForDisplay.numberOfPeople = numberOfPeople;
        }
        items.push(itemForDisplay);
      }
    });
    return items;
  };

  const items = getItemsFromTotalCost();

  const ItemsDisplay = ({ items }) => {
    console.log(items);
    return (
      <>
        <div className="display_box1">
          {items.length === 0 && <p>No items selected</p>}
          <table className="table_item_data">
            <thead>
              <tr>
                <th>Name</th>
                <th>Unit Cost</th>
                <th>Quantity</th>
                <th>Subtotal</th>
              </tr>
            </thead>
            <tbody>
              {items.map((item, index) => (
                <tr key={index}>
                  <td>{item.name}</td>
                  <td>${item.cost}</td>
                  <td>
                    {item.type === "meals" || item.numberOfPeople
                      ? ` For ${numberOfPeople} people`
                      : item.quantity}
                  </td>
                  <td>
                    {item.type === "meals" || item.numberOfPeople
                      ? `${item.cost * numberOfPeople}`
                      : `${item.cost * item.quantity}`}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </>
    );
  };

  const calculateTotalCost = (section) => {
    let totalCost = 0;
    if (section === "venue") {
      venueItems.forEach((item) => {
        totalCost += item.cost * item.quantity;
      });
    } else if (section === "av") {
      avItems.forEach((item) => {
        totalCost += item.cost * item.quantity;
      });
    } else if (section === "meals") {
      mealsItems.forEach((item) => {
        if (item.selected) {
          totalCost += item.cost * numberOfPeople;
        }
      });
    }
    return totalCost;
  };

  const venueTotalCost = calculateTotalCost("venue");
  const avTotalCost = calculateTotalCost("av");
  const mealsTotalCost = calculateTotalCost("meals");

  const navigateToProducts = (idType) => {
    if (idType == "#venue" || idType == "#addons" || idType == "#meals") {
      if (showItems) {
        // Check if showItems is false
        setShowItems(!showItems); // Toggle showItems to true only if it's currently false
      }
    }
  };

  const handleShowItems = function () {
    setShowItems(!showItems);
  };

  const totalCosts = {
    venue: venueTotalCost,
    av: avTotalCost,
    meals: mealsTotalCost,
  };

  return (
    <>
      <NavBar
        navigateToProducts={navigateToProducts}
        openItems={handleShowItems}
      />

      <div className="main_container">
        {!showItems ? (
          <div className="items-information">
            <ProductContainer id="venue">
              <Venue>
                <ProductText text="Venue Room Selection" />
                <VenueSelection
                  items={venueItems}
                  removeFromCart={handleRemoveFromCart}
                  addToCart={handleAddToCart}
                  remainingAuditoriumQuantity={remainingAuditoriumQuantity}
                />
                <TotalProductCost productTotalCost={venueTotalCost} />
              </Venue>

              {/* <div className="text">
                <h1>Venue Room Selection</h1>
              </div>
              <div className="venue_selection">
                {venueItems.map((item, index) => (
                  <div className="venue_main" key={index}>
                    <div className="img">
                      <img src={item.img} alt={item.name} />
                    </div>
                    <div className="text">{item.name}</div>
                    <div>${item.cost}</div>
                    <div className="button_container">
                      {venueItems[index].name ===
                      "Auditorium Hall (Capacity:200)" ? (
                        <>
                          <button
                            className={
                              venueItems[index].quantity === 0
                                ? "btn-warning btn-disabled"
                                : "btn-minus btn-warning"
                            }
                            onClick={() => handleRemoveFromCart(index)}
                          >
                            &#8211;
                          </button>
                          <span className="selected_count">
                            {venueItems[index].quantity > 0
                              ? ` ${venueItems[index].quantity}`
                              : "0"}
                          </span>
                          <button
                            className={
                              remainingAuditoriumQuantity === 0
                                ? "btn-success btn-disabled"
                                : "btn-success btn-plus"
                            }
                            onClick={() => handleAddToCart(index)}
                          >
                            &#43;
                          </button>
                        </>
                      ) : (
                        <div className="button_container">
                          <button
                            className={
                              venueItems[index].quantity === 0
                                ? " btn-warning btn-disabled"
                                : "btn-warning btn-plus"
                            }
                            onClick={() => handleRemoveFromCart(index)}
                          >
                            &#8211;
                          </button>
                          <span className="selected_count">
                            {venueItems[index].quantity > 0
                              ? ` ${venueItems[index].quantity}`
                              : "0"}
                          </span>
                          <button
                            className={
                              venueItems[index].quantity === 10
                                ? " btn-success btn-disabled"
                                : "btn-success btn-plus"
                            }
                            onClick={() => handleAddToCart(index)}
                          >
                            &#43;
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
              <div className="total_cost">Total Cost: ${venueTotalCost}</div> */}
            </ProductContainer>

            <ProductContainer>
              <Addon>
                <ProductText text="Add-ons Selection" />
                <AddonSelection />
                <TotalProductCost productTotalCost={avTotalCost} />
              </Addon>

              {/*Necessary Add-ons*/}
              {/* <div id="addons" className="venue_container container_main">
              <div className="text">
              <h1> Add-ons Selection</h1>
              </div>
              <div className="addons_selection"></div>
              <div className="total_cost">Total Cost:</div>
              </div> */}
            </ProductContainer>

            {/* Meal Section */}

            <ProductContainer id="meals">
              <Meal>
                <ProductText text="Meals Selection" />
                <NumberOfPeople
                  numberOfPeople={numberOfPeople}
                  setNumberOfPeople={setNumberOfPeople}
                />
                <MealSelection numberOfPeople={numberOfPeople} />
                <TotalProductCost productTotalCost={mealsTotalCost} />
              </Meal>

              {/* <div id="meals" className="venue_container container_main">
              <div className="text">
                <h1>Meals Selection</h1>
              </div>

              <div className="input-container venue_selection"></div>
              <div className="meal_selection"></div>
              <div className="total_cost">Total Cost: </div>
            </div> */}
            </ProductContainer>
          </div>
        ) : (
          <div className="total_amount_detail">
            <TotalCost
              totalCosts={totalCosts}
              handleClick={handleToggleItems}
              ItemsDisplay={() => <ItemsDisplay items={items} />}
            />
          </div>
        )}
      </div>
    </>
  );
};

export default ConferenceEvent;
